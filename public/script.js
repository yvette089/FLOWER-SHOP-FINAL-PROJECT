fetch("http://localhost:3000/posts")
.then(res => res.json())
.then(data => {
    const shop = document.getElementById("shop-products");
    const bouquet = document.getElementById("bouquet-products");
    if (shop) shop.innerHTML = "";
    if (bouquet) bouquet.innerHTML = "";

    data.forEach(post => {
        const card = `
            <article class="bouquet-card" style="border:1px solid #f3dcff; background:#fff;">
                ${post.image ? `<img src="${post.image}" alt="${post.title}">` : ""}
                <div class="bouquet-content">
                    <h4>${post.title}</h4>
                    <p>${post.content}</p>
                    <p><strong>₱ ${Number(post.price || 0).toFixed(2)}</strong></p>
                    <p style="font-size:.8rem; color:#6b4f79;">Category: ${post.category || 'flowers'}</p>
                </div>
            </article>
        `;

        if (post.category === "bouquet") {
            if (bouquet) bouquet.innerHTML += card;
        } else {
            if (shop) shop.innerHTML += card;
        }
    });
})
.catch(() => {
    // If posts endpoint is unavailable, do nothing.
});