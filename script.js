const products = [
    {
        id: 1,
        name: "iPhone 15",
        price: 75000,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
        description: "Latest Apple smartphone"
    },

    {
        id: 2,
        name: "AirPods Pro",
        price: 12000,
        image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500",
        description: "Wireless noise cancelling earbuds"
    },

    {
        id: 3,
        name: "Smart Watch",
        price: 5000,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
        description: "Fitness tracking smart watch"
    },

    {
        id: 4,
        name: "Gaming Laptop",
        price: 85000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
        description: "High performance gaming laptop"
    },
];

let cart = [];
let total = 0;
let h3 = document.createElement("h3");
h3.textContent = `T0tal : ${total}`;

document.querySelector(".container").appendChild(h3);

getDataFromLocalStorage();



products.forEach((product) => {


    createProduct(product)


})


function createProduct(product) {


    const card = document.createElement("div");
    card.classList.add("productCard");

    const image = document.createElement("img");
    image.src = product.image;

    const heading = document.createElement("h2");
    heading.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `₹${product.price}`;
    const description = document.createElement("p");



    description.textContent = product.description;



    const button = document.createElement("button");
    button.textContent = "Add To Cart";

    button.addEventListener("click", () => {

        let item = {
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            description: product.description,
            quantity: 1
        }

        let results = cart.find((saman) => {
            return product.id === saman.id
        })
        console.log(results)

        if (results) {
            results.quantity++;

        }
        else {
            cart.push(item);
        }

        createCart()


    })



    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(price);
    card.appendChild(description);
    card.appendChild(button);
    document.querySelector(".productsContainer").appendChild(card);



}


function createCart() {

    document.querySelector(".cartContainer").innerHTML = ""
    saveToLocalStorage(cart);


    if (cart.length === 0) {
        let p = document.createElement("p");
        p.textContent = "Cart is Empty";
        document.querySelector(".cartContainer").appendChild(p);
        calAmt(cart);

        return;

    }



    calAmt(cart);


    cart.forEach((Item) => {


        const card = document.createElement("div");
        card.classList.add("productCard");

        const image = document.createElement("img");
        image.src = Item.image;

        const heading = document.createElement("h2");
        heading.textContent = Item.name;

        const price = document.createElement("p");
        price.textContent = `₹${Item.price}`;
        const description = document.createElement("p");

        let qDiv = document.createElement("div");
        qDiv.classList.add("qDiv")


        let quantity = document.createElement("h4");
        quantity.textContent = ` ${Item.quantity}`;

        let minus = document.createElement("button");
        // minus.classList.add("minus");
        minus.textContent = "-"

        let plus = document.createElement("button");
        // plus.classList.add("plus");

        plus.textContent = "+";






        description.textContent = Item.description;



        const delButton = document.createElement("button");
        delButton.textContent = "Delete";

        delButton.addEventListener("click", () => {
            let res = cart.filter((delItem) => {
                return delItem.id !== Item.id;
            })

            cart = res

            createCart()
        });


        plus.addEventListener("click", () => {

            let results = cart.find((saman) => {
                return Item.id === saman.id
            })
            console.log(results)

            if (results) {
                results.quantity++;
            }

            createCart()


        })

        minus.addEventListener("click", () => {



            if (Item.quantity > 1) {
                Item.quantity--;

            } else {
                let res = cart.filter((delItem) => {
                    return delItem.id !== Item.id;
                })

                cart = res

            }

            createCart()

        })

        card.appendChild(image);
        card.appendChild(heading);
        card.appendChild(price);
        card.appendChild(description);
        card.appendChild(delButton);
        qDiv.appendChild(minus)
        qDiv.appendChild(quantity);
        qDiv.appendChild(plus);
        card.appendChild(qDiv);
        document.querySelector(".cartContainer").appendChild(card);




    })






}


function calAmt(cart) {
    total = 0

    cart.forEach((asla) => {
        total = total + (asla.quantity * asla.price)
    });
    h3.textContent = `Total : ${total}`;

}


function saveToLocalStorage(cart) {
    if (cart.length != 0) {
        localStorage.setItem("items", JSON.stringify(cart));
    }
    else {
        localStorage.clear()
    }
}

function getDataFromLocalStorage() {
    let data = localStorage.getItem("items");


    if (data) {
        let parsedData = JSON.parse(data);
        parsedData.forEach((parse) => {
            cart.push(parse);
        })
    }

    createCart();
}