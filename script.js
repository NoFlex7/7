const products = [
    { id: 1, title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops", price: 109.95, image: "https://avatars.mds.yandex.net/i?id=a80c6c9f19be524997f88f36ee74e17b7eee4dd1-5538118-images-thumbs&n=13" },
    { id: 2, title: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3, image: "https://shifo.uz/upload/iblock/d6d/d6d9739ab5e03d1f598b157f2bfd43d4.jpg" },
    { id: 3, title: "Mens Cotton Jacket", price: 55.99, image: "https://cdn1.img.sputniknews.uz/img/378/97/3789713_0:160:3077:1890_1920x0_80_0_0_a992c2f247df2be3d3f313886864083c.jpg" },
    { id: 4, title: "Mens Casual Slim Fit", price: 15.99, image: "https://data.daryo.uz/media/cache/2021/04/%D0%BF%D1%80%D0%BE%D0%B4%D1%83%D0%BA%D1%82%D1%8B-800x600.jpg" },
    { id: 5, title: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet", price: 695, image: "https://data.daryo.uz/media/cache/2020/06/bob-955x636.png" },
    { id: 6, title: "Solid Gold Petite Micropave", price: 168, image: "https://yukber.uz/image/cache/catalog/product/YK2666/2666-700x700.jpg" },
    { id: 7, title: "White Gold Plated Princess", price: 9.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFH96JMYSeqfIwqukzNmrrNyEblkvpPNKQtw&s" },
    { id: 8, title: "Pierced Owl Rose Gold Plated Stainless Steel Double", price: 10.99, image: "https://admin.deya.uz/products/56fSrSSdYa.png" },
    { id: 9, title: "WD 2TB Elements Portable External Hard Drive - USB 3.0", price: 64, image: "https://s3.fortifai.uz/shop/moderation/partner-1294/1747143018-2.png" },
    { id: 10, title: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109, image: "https://s3.fortifai.uz/shop/moderation/partner-1294/1747143018-2.png" }
];

let totalPrice = 0;

function renderProducts() {
    const productList = document.getElementById('product-list');
    productList.innerHTML = ""; // очищаем список

    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.classList.add('product');

        productDiv.innerHTML = `
            <img class="w-full h-[250px]" src="${product.image}" alt="${product.title}">
            <h3>${product.title}</h3>
            <p>Цена: $${product.price}</p>
            <button>Купить</button>
        `;

        const button = productDiv.querySelector('button');
        button.addEventListener('click', () => addToCart(product.price));

        productList.appendChild(productDiv);
    });
}

function addToCart(price) {
    totalPrice += price;
    document.getElementById('total-price').textContent = totalPrice.toFixed(2);
}

renderProducts();
