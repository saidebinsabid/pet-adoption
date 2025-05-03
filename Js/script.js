function categoriesLoaded(){
    fetch("https://openapi.programming-hero.com/api/peddy/categories")
    .then((res)=>res.json())
    .then((data)=> displayCategories(data.categories))
}
// displayCategories(data.categories)
function displayCategories(categories){
    const categoriesContainer = document.getElementById("categories-container");
    
    for(let category of categories){
       const div = document.createElement("div");
       div.id = `btn-${category.category}`;
       div.dataset.category = encodeURIComponent(category.category);
       div.classList.add
       ("border-2", 
        "gap-3", 
        "flex", 
        "justify-center", 
        "items-center", 
        "px-12",
        "rounded-lg", 
        "py-4");
        div.innerHTML =` 
        <img class="w-10 h-10" src="${category.category_icon}" alt="">
        <h1 class="text-xl font-semibold">${category.category}</h1>
        `;
        div.addEventListener("click", () => {
            console.log(category.category);
            loadPetByCategory(category.category);
        });
        categoriesContainer.append(div);
    }
}
function loadPetByCategory(category){
    fetch(`https://openapi.programming-hero.com/api/peddy/category/${category}`)
    .then((res)=> res.json())
    .then((data)=> displayPet(data.data))
}

function petLoaded(){
    fetch("https://openapi.programming-hero.com/api/peddy/pets")
    .then((res)=> res.json())
    .then((data)=> displayPet (data.pets))
}


const displayPet = (pets)=> {
const petsContainer = document.getElementById("pets-container");
petsContainer.innerHTML = "";


    pets.forEach((pet) => {
        const petCard = document.createElement("div");
        petCard.classList.add("border-2", "rounded-lg");
        const petBreed = pet.breed ? pet.breed : "Breed Not Defined!!!";

        petCard.innerHTML = `
        <div class="p-4">
                        <img class="mx-auto rounded-lg border-2" src="${pet.image}" alt="">
                        </div>
                        <div class="flex flex-col gap-2 p-4">
                            <h1 class="text-xl font-semibold">${pet.pet_name}</h1>
                            <p class="mr-2"><i class="fa-solid fa-table-cells-large"></i> Breed: ${petBreed}</p>
                            <p class="mr-2"><i class="fa-solid fa-calendar-days"></i>Birth: ${pet.date_of_birth}</p>
                            <p class="mr-2"><i class="fa-solid fa-venus"></i>Gender: ${pet.gender}</p>
                            <p class="mr-2"><i class="fa-solid fa-dollar-sign"></i>Price : ${pet.price}</p>
                        </div>
                        <div class="flex justify-between w-11/12 mx-auto py-5">
                            <button class="btn bg-gray-100 px-3"><i class="fa-solid fa-thumbs-up"></i></button>
                            <button class="btn font-bold text-[#0E7A81] bg-gray-100 px-3">Adopt</button>
                            <button class="btn font-bold text-[#0E7A81] bg-gray-100 px-3">Details</button>
                        </div>
        `;
        petsContainer.append(petCard);
    })
};
categoriesLoaded();
petLoaded()