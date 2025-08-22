
let products = {
    data: [
        {
            productName: "Beautiful shirt",
            category: "Topwear",
            price: "30",
            image: "images/shirt1.avif"
        },
        {
            productName: "Blue jacket",
            category: "Jacket",
            price: "60",
            image: "images/jeck1.avif"
        },
        {
            productName: "Unique watch",
            category: "watch",
            price: "150",
            image: "images/watch1.avif"
        },
        {
            productName: "Fit pant",
            category: "Bottomwear",
            price: "45",
            image: "images/pant1.avif"
        },
        {
            productName: "Beautiful shirt",
            category: "Topwear",
            price: "30",
            image: "images/shirt1.avif"
        },
        {
            productName: "Stylish blue shirt",
            category: "Topwear",
            price: "24",
            image: "images/shirt2.avif"
        },
        {
            productName: "Regular pant",
            category: "Bottomwear",
            price: "48",
            image: "images/pant2.avif"
        },
        {
            productName: "Healthy watch",
            category: "watch",
            price: "129",
            image: "images/watch2.avif"
        },
        {
            productName: "Lather jacket",
            category: "jacket",
            price: "75",
            image: "images/jeck2.avif"
        },
        {
            productName: "Luxury watch",
            category: "watch",
            price: "66",
            image: "images/watch3.avif"
        },
        {
            productName: "Brown pant",
            category: "Bottomwear",
            price: "83",
            image: "images/pant3.avif"
        },
        {
            productName: "Heavy jacket",
            category: "jacket",
            price: "55",
            image: "images/jeck3.avif"
        },
        {
            productName: "Basic shirt",
            category: "Topwear",
            price: "33",
            image: "images/shirt3.avif"
        },
        {
            productName: "Abroad shirt",
            category: "Topwear",
            price: "38",
            image: "images/shirt4.avif"
        },
        {
            productName: "Zipper jacket",
            category: "jacket",
            price: "77",
            image: "images/jeck4.avif"
        },
        {
            productName: "Expensive watch",
            category: "watch",
            price: "73",
            image: "images/watch4.avif"
        },
    ]
}

const content = document.querySelector(".content");
const buttons = document.querySelectorAll(".buttons button");


function displayProducts(list) {
    content.innerHTML = "";

    for (let i of list) {
        const card = document.createElement("div")
        card.classList.add("card", i.category)
        const imgContaner = document.createElement("div")
        imgContaner.classList.add("img-contaner")
        const img = document.createElement("img")
        img.setAttribute("src", i.image)
        const titleDiv = document.createElement("div")
        titleDiv.classList.add("title-div")
        const headingTitle = document.createElement("h5")
        headingTitle.classList.add("heading")
        headingTitle.textContent = i.productName.toLocaleUpperCase()
        const priceDiv = document.createElement("p")
        priceDiv.textContent = "$" + i.price

        card.appendChild(imgContaner)
        imgContaner.appendChild(img)
        imgContaner.appendChild(titleDiv)
        titleDiv.appendChild(headingTitle)
        titleDiv.appendChild(priceDiv)

        const content = document.querySelector(".content")
        content.appendChild(card)
    }

}

displayProducts(products.data);

const btn = document.querySelectorAll("button")


btn.forEach(mybtn => {
    mybtn.addEventListener("click", (e) => {
        btn.forEach(b => b.classList.remove("active"))

        mybtn.classList.add("active")

       const filter = mybtn.getAttribute("data-filter");


        if (filter === "all") {
            displayProducts(products.data);
        } else {
            const filtered = products.data.filter(item => item.category === filter);
            displayProducts(filtered);
        }
    })
})

