const createElement = (arr)=>{
  const htmlElement = arr.map((el)=> `<span class="btn"> ${el}</span>`)
  return htmlElement.join(" ");
}


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.length = "en-EN"
  window.speechSynthesis.speak(utterance);
}

const manageSpinner = (status) =>{
   if (status == true) {
    document.getElementById("loader").classList.remove("hidden");
     document.getElementById("word-content").classList.add("hidden");
   } else {
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("word-content").classList.remove("hidden");
   }
}

const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((json) => displayLessons(json.data));
};

const removeActiveClass = () => {
  const allBtn = document.querySelectorAll(".lesson-btn");
  allBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadLevelword = (id) => {
    manageSpinner(true)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");
      displayLevelword(data.data);
    });
};

const loadWordDetail = async (id)=>{
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetail(details.data);
//   fetch(url)
//     .then((res) => res.json())
//     .then((data) => {
//       console.log(data.data);
//     });
}
const displayWordDetail = (word)=>{
     const displaybox = document.getElementById("details-container")
     displaybox.innerHTML = `<div>
      <h2 class="text-2xl font-bold">${word.word} (<i class="fa-solid fa-microphone"></i>${word.pronunciation})</h2>
    </div>
    <div>
      <h2 class="text-2xl font-bold">Meaning</h2>
      <p>${word.meaning ? word.meaning : "not found"}</p>
    </div>
    <div>
      <h2 class="text-2xl font-bold">Example</h2>
      <p>${word.example ? word.example : "not found"}</p>
    </div>
    <div>
      <h2 class="text-2xl font-bold">${word.sentence}</h2>
 </div>
    <div>
 ${createElement(word.synonyms)}

 </div>
 
 
 `
     document.getElementById("my_modal_5").showModal();
}  

const displayLevelword = (words) => {
  const wordContainer = document.getElementById("word-content");
  wordContainer.innerHTML = "";
  if (words.length == 0) {
    wordContainer.innerHTML = `
            <div class="text-center col-span-3 bg-white rounded-lg">
            <img src="./assets/alert-error.png" alt="empty" class="mx-auto pt-[64px]">
                <p class="text-[14px] leading-[24px] pt-[64px] text-[#79716B] font-bangla">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <h2 class="pt-[12px] font-bangla font-medium leading-[40px] text-[#292524] pb-[64px] text-[35px]">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        manageSpinner(false)
    return;
  }
  words.forEach((word) => {
    const card = document.createElement("div");
    card.innerHTML = `
         <div class="bg-white p-10 rounded-lg shadow-sm text-center">
               <h2 class="font-bold text-[32px] leading-[40px] text-black">${word.word ? word.word : "not found"}</h2>
               <p class="font-medium text-[20px] leading-6 text-black py-6">Meaning /Pronounciation</p>
               <div class="font-semibold text-[24px] text-[#18181B] font-bangla pb-[56px]">${word.meaning ? word.meaning : "not found"}  ${word.pronunciation ? word.pronunciation : "not found"}</div>
               <div class="flex items-center justify-between">
                <button class="btn btn-primary" onclick="loadWordDetail(${word.id})"><i class="fa-solid fa-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn btn-primary"><i class="fa-brands fa-soundcloud"></i></button>
               </div>
                   </div>
        `;
    wordContainer.appendChild(card);
  
  });
    manageSpinner(false)
};

const displayLessons = (lesson) => {
  //  container ke dhorbo and empty value patahabo
  const lessonContainer = document.getElementById("lesson-content");
  lessonContainer.innerHTML = "";
  // sb gula content ke ak ak kore dhorbo loop chaliye
  for (const lessons of lesson) {
    // element create korte hbe
    const btndiv = document.createElement("div");
    btndiv.innerHTML = `
           <button id="lesson-btn-${lessons.level_no}" onclick="loadLevelword(${lessons.level_no})" href="#" class="btn btn-outline btn-primary lesson-btn mb-3">
           <i class="fa-solid fa-book"></i> Lesson ${lessons.level_no}
        </button>
          `;
    lessonContainer.append(btndiv);
  }
};

loadLessons();



document.getElementById("btn-search").addEventListener("click", function() {
  removeActiveClass();
  const input = document.getElementById("input-search")
  const searchValue = input.value.trim().toLowerCase();
  console.log(searchValue)
  fetch("https://openapi.programming-hero.com/api/words/all")
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords)
      const filterwords = allWords.filter(word=> word.word.toLowerCase().includes(searchValue)) 
      displayLevelword(filterwords)
    });
});