const breadcrumbData = [
    { name: "Home", url: "#", icon: "fa-solid fa-house" },
    { name: "Products", url: "#", icon: "fa-solid fa-box-open" },
    { name: "Electronics", url: "#", icon: "fa-solid fa-microchip" },
    { name: "Mobile Phones", url: "#", icon: "fa-solid fa-mobile-screen-button" }
];

const breadcrumbList = document.getElementById('breadcrumb-list');

breadcrumbData.forEach((item, index) => {
    const li = document.createElement('li');

    const icon = document.createElement('i');
    icon.className = item.icon;

    const text = document.createElement('span');
    text.textContent = item.name;

    if (index === breadcrumbData.length - 1) {
        li.classList.add('active');
        li.appendChild(icon);
        li.appendChild(text);
    } else {
        const a = document.createElement('a');
        a.href = item.url;
        a.appendChild(icon);
        a.appendChild(text);
        li.appendChild(a);
    }

    breadcrumbList.appendChild(li);
});