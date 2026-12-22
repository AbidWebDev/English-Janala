const createElement = (arr) =>{
    const htmlEliment = arr.map((el) => `<span class="btn">${el}</span>`);
    return htmlEliment.join("");
    
}
function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const menezSpinner = (status)=>{
    if (status == true) {
        document.getElementById('spinner-container').classList.remove("hidden")
        document.getElementById('word-container').classList.add("hidden")
    }
    else{
        document.getElementById('word-container').classList.remove("hidden")
        document.getElementById('spinner-container').classList.add("hidden")
        
    }
}

const loadLassons = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
        .then(res => res.json())
        .then(data => {
            //console.log(data.data);
            displayLesons(data.data)
        })
}

const removeActive = () => {
    const lessonBtns = document.querySelectorAll(".lesson-btnn")
    console.log(lessonBtns);

    lessonBtns.forEach(btn => {
        btn.classList.remove("active")
    })

}

const loadWavelWord = (id) => {
    menezSpinner(true);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then(res => res.json())
        .then(data => {
            removeActive()
            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            clickBtn.classList.add("active")
            displyLavelWords(data.data)
        })
}

const loadWordDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`

    const res = await fetch(url)
    const details = await res.json()
    dislayWordDetails(details.data)

}

const dislayWordDetails = (word) => {
    const detailsConteiner = document.getElementById('details-container')
    detailsConteiner.innerHTML = `
                    <div class="">
                        <h2 class="text-2xl font-bold">${word.word}(<i class="fa-solid fa-microphone-lines"></i>:${word.pronunciation})</h2>
                    </div>
                    <div class="">
                        <h2 class="font-bold">Meaning</h2>
                        <p class="">${word.meaning}</p>
                    </div>
                    <div class="">
                        <h2 class="font-bold">Example</h2>
                        <p class="">${word.sentence}</p>
                    </div>
                    <div class="">
                        <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>
                        <div class="">${createElement(word.synonyms)}</div>
                    </div>
    `


    document.getElementById('word_modal').showModal()
}


const displyLavelWords = (words) => {
    const wordContainer = document.getElementById('word-container')
    wordContainer.innerHTML = ''

    if (words.length == 0) {
        wordContainer.innerHTML = `
        
        <div class="text-center col-span-full rounded-xl py-10 space-y-6 font-bangla">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="text-xl font-medium text-gray-400  ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="font-bold text-4xl">নেক্সট Lesson এ যান।</h2>
            </div>`
            menezSpinner(false)
            return
    }

    words.forEach(word => {
        // console.log(word);

        const wordDiv = document.createElement('div')
        wordDiv.innerHTML = `
          <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5 space-y-4">
                <h2 class="font-bold text-2xl">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
                <p class="font-semibold">Meaning /Pronounciation</p>
                <div class="font-semibold text-2xl font-bangla">"${word.meaning ? word.meaning : "অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : " উচ্চারণ পাওয়া যায়নি"}"</div>
                <div class="flex justify-between items-center">
                    <button onclick="loadWordDetails(${word.id})" class="btn bg-[#E8F4FF] hover:bg-[#1A91FF90]"><i class="fa-solid fa-circle-info"></i></button>
                    <button onclick="pronounceWord('${word.word}')" class="btn bg-[#E8F4FF] hover:bg-[#1A91FF90]"><i class="fa-solid fa-volume"></i></button>
                </div>
            </div>
        `
        wordContainer.append(wordDiv)
    });
    menezSpinner(false)
}

const displayLesons = (lessons) => {
    const lavelContainer = document.getElementById('lavel-container')
    lavelContainer.innerHTML = ""
    lessons.forEach(lesson => {
        const btnDiv = document.createElement('div')
        btnDiv.innerHTML = `
                <button id="lesson-btn-${lesson.level_no}" onclick="loadWavelWord(${lesson.level_no})" class="btn btn-outline btn-primary lesson-btnn">
                     <i class="fa-solid fa-book-open"></i>Lesson-${lesson.level_no}
                </button>
        `
        lavelContainer.append(btnDiv)
    });
}


loadLassons()


document.getElementById("btn-search").addEventListener('click', ()=>{
    removeActive()
    const input = document.getElementById("input-search")
    const searchValue = input.value.trim().toLowerCase()
    //console.log(searchValue);

    fetch('https://openapi.programming-hero.com/api/words/all')
    .then(res=>res.json())
    .then(data=>{
        const allWords=data.data
        //console.log(allWords);
        const filtterWords = allWords.filter(word=>word.word.toLowerCase().includes(searchValue))
        displyLavelWords(filtterWords);
        
    })
} )