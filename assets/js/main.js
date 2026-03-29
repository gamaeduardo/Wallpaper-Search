const apiKeyUnsplash = 'Rk-jxwSHQYs8biS7u-zUws9Rf-Vt0tTX19UvX72Sl9A';
const apiKeyWallhaven = 'MT9clhTFRJxV1pOsdxqkP2ZQroEyx03h';
const apiKeyPixabay = '55218397-8739e5b80171409719bb2df25';

const buttonSend = document.querySelector('#button-send')
let wallpapersViewArea = document.querySelector('.wallpapers-view-area')
let inicialSend = true
let quadId = 1

buttonSend.addEventListener('click', function() {
    document.querySelector('#input-user').value == '' ? null : enviar()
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
    quadImages.appendChild(document.createElement('div'))
    quadImages.appendChild(document.createElement('div'))
    quadImages.appendChild(document.createElement('div'))
    quadImages.appendChild(document.createElement('div'))

    div.appendChild(answerText)
    div.appendChild(promptText)
    div.appendChild(quadImages)
    wallpapersViewArea.appendChild(div)

    const motor = "pixabay"
    buscarImagens(prompt, quadId, motor)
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
        }

    }

    const motorConfig = searchMotors[motor]
    const link = searchMotors[motor].url

    fetch( motor == "wallhaven" ? 'https://api.allorigins.win/raw?url=' + encodeURIComponent(link) : link)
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

function exibirImagem(fotos, id, motor) {
    console.log(`Foram encontradas ${fotos.length} fotos.`);
    let contador = 1
    // Percorrendo o Array de Objetos
    const apenasQuatro = fotos.slice(0, 4)
    apenasQuatro.forEach((foto, index) => {
        // Aqui você acessa as propriedades do objeto 'foto'
        // const info = {
        //     posicao: index + 1,
        //     autor: foto.user.name, // Objeto dentro de objeto
        //     linkOriginal: foto.urls.raw,
        //     descricao: foto.alt_description || "Sem descrição",
        //     likes: foto.likes
        // };

        if (motor == "unsplash") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.urls.regular})`
        }
        if (motor == "wallhaven") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.thumbs.large})`
        }
        if (motor == "pixabay") {
            document.querySelector(`.quad-${id} div:nth-child(${contador})`).style.backgroundImage = `url(${foto.largeImageURL})`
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
