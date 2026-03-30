const apiKeyUnsplash = 'Rk-jxwSHQYs8biS7u-zUws9Rf-Vt0tTX19UvX72Sl9A';
const apiKeyWallhaven = 'MT9clhTFRJxV1pOsdxqkP2ZQroEyx03h';
const apiKeyPixabay = '55218397-8739e5b80171409719bb2df25';
const apiKeyPexels = 'xDiHw4qWrxxMtGw85BGiDUR5aRDP4FihHCQI7feBfxeshVotbdz9yyFL';
const apiKeyPollinations = 'sk_cNL060EODQ1fW7nyfj8uBogYvPPduZb8';
const apiKeyGiphy = 'yDFu2cp4NitFweYpda3iNBMWu4onLj2B';
const apiKeyRawg = 'b3a63a94af8d49ca94ac0c3b525cd798';

const buttonSend = document.querySelector('#button-send')
let wallpapersViewArea = document.querySelector('.wallpapers-view-area')
let createImage = document.querySelector('#create-image')
let createImageOn = false
let inicialSend = true
let quadId = 1
let infoImagesSaved = []

buttonSend.addEventListener('click', function() {
    document.querySelector('#input-user').value == '' ? null : enviar()
})

createImage.addEventListener('click', function() {
    createImageOn == false ? createImageOn = true : createImageOn = false
    console.log(createImageOn)
})



document.querySelector('#input-user').addEventListener('keydown', function(e) {
    if (e.key == "Enter" && document.querySelector('#input-user').value != '') {
        enviar()
    }
})


function enviar() {
    let entrada = document.querySelector('#input-user').value

    if (inicialSend == true) {
        document.querySelector('.options-search').classList.add('sumir')
        wallpapersViewArea.classList.add('view-images')


        setTimeout(() => {
            wallpapersViewArea.innerHTML = ''
        }, 400);

        setTimeout(() => {
            document.querySelector('.options-search').style.display = 'none'
        }, 200);

    }

    const div = document.createElement('div')
    div.classList.add('user-text-modal')
    const inputText = document.createTextNode(entrada)
    div.appendChild(inputText)
    document.querySelector('#input-user').value = ''


    let timeAnswer
    if (inicialSend == true) {
        setTimeout(() => {
            wallpapersViewArea.appendChild(div)
            timeAnswer = 1000
        }, 800);
    } else {
        setTimeout(() => {
            wallpapersViewArea.appendChild(div)
            timeAnswer = 400
        }, 200);
    }

    if (inicialSend == true) {
        setTimeout(() => {
            gerarResposta(entrada)
        }, 1000);
    } else {
        setTimeout(() => {
            gerarResposta(entrada)
        }, 400);
    }

    inicialSend = false
    wallpapersViewArea.scrollTo({
        top: wallpapersViewArea.scrollHeight,
        behavior: "smooth"
    })
}

function gerarResposta(prompt) {
    const div = document.createElement('div')
    div.classList.add('answer-modal')

    const answerText = document.createTextNode(`Procurando imagens para:`)
    const promptText = document.createElement('span')
    promptText.appendChild(document.createTextNode(`"${prompt}"`))

    const quadImages = document.createElement('div')
    quadImages.classList.add(`quad-images-area`)
    quadImages.classList.add(`quad-${quadId}`)

    const d1 = document.createElement('div')
    const d2 = document.createElement('div')
    const d3 = document.createElement('div')
    const d4 = document.createElement('div')

    d1.addEventListener('click', function() {
        abrirImagem((getComputedStyle(d1)).getPropertyValue('background-image'), d1.parentElement.className, "position-1")
    })
    d2.addEventListener('click', function() {
        abrirImagem((getComputedStyle(d2)).getPropertyValue('background-image'), d2.parentElement.className, "position-2")
    })
    d3.addEventListener('click', function() {
        abrirImagem((getComputedStyle(d3)).getPropertyValue('background-image'), d3.parentElement.className, "position-3")
    })
    d4.addEventListener('click', function() {
        abrirImagem((getComputedStyle(d4)).getPropertyValue('background-image'), d4.parentElement.className, "position-4")
    })

    quadImages.appendChild(d1)
    quadImages.appendChild(d2)
    quadImages.appendChild(d3)
    quadImages.appendChild(d4)

    div.appendChild(answerText)
    div.appendChild(promptText)
    div.appendChild(quadImages)
    wallpapersViewArea.appendChild(div)

    if (createImageOn == false) {
        const selectMotor = document.querySelector('#select-motor')
        const motor = selectMotor.options[selectMotor.selectedIndex].value
        console.log(motor)


        buscarImagens(prompt, quadId, motor)
    }
    else {
        construirImagem(prompt, quadId)
    }
    

    quadId++
    wallpapersViewArea.scrollTo({
        top: wallpapersViewArea.scrollHeight,
        behavior: "smooth"
    })
}

function buscarImagens(tema,id, motor) {
    const searchMotors = {
        unsplash: {
            logo: null,
            foco: "Fotografias",
            nome: "Unsplash",
            url: `https://api.unsplash.com/search/photos?query=${tema}&per_page=4&client_id=${apiKeyUnsplash}`,
            path: 'results'
        },
        wallhaven: {
            logo: null,
            foco: "Wallpapers",
            nome: "Wallhaven",
            url: `https://wallhaven.cc/api/v1/search?q=${tema}&categories=110&purity=100&sorting=toplist&apikey=${apiKeyWallhaven}`,
            parameter: "q",
            path: 'data'
        },
        pixabay: {
            logo: null,
            foco: "Ilustrações/Geral",
            nome: "Pixabay",
            url: `https://pixabay.com/api/?key=${apiKeyPixabay}&q=${tema}&per_page=4&image_type=all`,
            path: 'hits'
        },
        giphy: {
            logo: null,
            foco: "Gifs/Adesivos Animados",
            nome: "Giphy",
            url: `https://api.giphy.com/v1/gifs/search?api_key=${apiKeyGiphy}&q=${tema}&limit=4`,
            path: 'data'
        },
        rawg: {
            logo: null,
            foco: "Imagens relacionadas a Jogos",
            nome: "Rawg",
            url: `https://api.rawg.io/api/games?key=${apiKeyRawg}&search=${tema}&page_size=4`,
            path: 'results'
        },
        pexels: {
            logo: null,
            foco: "Ilustrações/Geral",
            nome: "Pexels",
            url: `https://api.pexels.com/v1/search?query=${tema}&per_page=4`,
            path: 'photos',
            headers: { 'Authorization': apiKeyPexels }
        }

    }

    const motorConfig = searchMotors[motor]
    const link = searchMotors[motor].url
    let motorAjustado

    if (motor == "wallhaven") {
        motorAjustado = 'https://api.allorigins.win/raw?url=' + encodeURIComponent(link)
    }
    else {
        motorAjustado = link
    }

    fetch(motorAjustado, { headers: motorConfig.headers || {} })
        .then(resposta => resposta.json())
        .then(dados => {
            // 'dados' é o Objeto principal.
            // 'results' é o ARRAY que contém os objetos de cada foto.

            const listaDeFotos = dados[motorConfig.path] || [];
            console.log('Deu Certo')
            exibirImagem(listaDeFotos,id, motor);
        })
        .catch(erro => {
            console.warn("Falha na busca")
            const listaDeFotos = []
            exibirImagem(listaDeFotos,id, motor);
        });
}

// ARRUMAR
function construirImagem(tema, id) {
    const listaDeFotos = []

    for(let i = 1; i <= 4; i++) {
        const seed = Math.floor(Math.random() * 1000000)

        const temaTratado = encodeURIComponent(tema)
        listaDeFotos.push({
            url: `https://image.pollinations.ai/prompt/${temaTratado}?seed=${seed}&model=flux&width=1080&height=1920&nologo=true`,
            tema: tema
        })
        console.log(listaDeFotos)
    }

    exibirImagem(listaDeFotos, id, "pollinations")
}


function exibirImagem(fotos, id, motor) {
    console.log(`Foram encontradas ${fotos.length} fotos.`);
    let contador = 1
    let idInfoImage
    let firstTag
    
    const apenasQuatro = fotos.slice(0, 4)
    apenasQuatro.forEach((foto, index) => {

        if (motor == "unsplash") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.urls.regular})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'unsplash',
                title: foto.alt_description,
                author: foto.user.name,
                url: foto.links.html
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "wallhaven") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.thumbs.large})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'wallhaven',
                title: `Wallpaper ${foto.resolution}`,
                author: "Wallhaven Community",
                url: foto.url
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "pixabay") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.largeImageURL})`
            firstTag = foto.tags.split(',')[0]
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'pixabay',
                title: firstTag,
                author: foto.user,
                url: foto.pageURL
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "giphy") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.images.original.url})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'giphy',
                title: foto.title || "Gif of Giphy Community",
                author: foto.username || "Giphy Community",
                url: foto.pageURL
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "rawg") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.background_image})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'rawg',
                title: foto.name || "Image of RAWG Cummunity",
                author: foto.username || "RAWG Cummunity",
                url: "https://rawg.io/"
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "pexels") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.src.medium})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'pexels',
                title: foto.alt,
                author: foto.photographer,
                url: foto.url
            }
            infoImagesSaved.push(idInfoImage)
        }
        if (motor == "pollinations") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.url})`
            idInfoImage = {
                id: `quad-${id}`,
                item: `position-${contador}`,
                website: 'pollinations',
                title: `Arte Gerada: ${foto.tema}`,
                author: 'Pollinations AI',
                url: foto
            }
            infoImagesSaved.push(idInfoImage)
        }

        contador++
    });

    if (fotos.length < 4) {
        for (let i = 1; i < 5; i++) {
            if((document.querySelector(`.quad-${id} div:nth-child(${i})`).style.backgroundImage) == ''){
                document.querySelector(`.quad-${id} div:nth-child(${i})`).innerHTML = `<span class="material-symbols-outlined">no_photography</span>`
            }
        }
    }
}

function abrirImagem(urlImage, idQuadParent, idQuadChild) {
    const layer = document.querySelector('.layer-image-view')
    const image = document.querySelector('.image-area img')
    const nav = document.querySelector('nav')
    const main = document.querySelector('main')
    const website = document.querySelector('.website-credits h1 a')
    const author = document.querySelector('.author-credits h2')
    const title = document.querySelector('.author-credits h1')
    const buttonLink = document.querySelector('.actions-view button a')

    const parent = idQuadParent.slice(idQuadParent.indexOf(' ') + 1)
    const child = idQuadChild


    const imageInfoSelect = infoImagesSaved.find(obj => obj.id == parent && obj.item == child)
    
    website.innerHTML = imageInfoSelect.website
    author.innerHTML = imageInfoSelect.author
    title.innerHTML = imageInfoSelect.title
    buttonLink.href = imageInfoSelect.url
    




    image.src = urlImage.slice(5, -2)
    layer.style.display = 'flex'
    setTimeout(() => {
        layer.style.opacity = 1
        nav.classList.add('blur')
        main.classList.add('blur')
    }, 200);

    console.log(infoImagesSaved)

}

function fecharImagem() {
    const layer = document.querySelector('.layer-image-view')
    const nav = document.querySelector('nav')
    const main = document.querySelector('main')


    layer.style.opacity = 0
    setTimeout(() => {
        layer.style.display = 'none'
    }, 200);

    nav.classList.remove('blur')
    main.classList.remove('blur')

}
