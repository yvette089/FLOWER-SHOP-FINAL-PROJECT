const apiBase = (() => {
    if (window.location.protocol === 'file:') {
        return 'http://localhost:3000';
    }
    const port = window.location.port || '3000';
    return `${window.location.protocol}//${window.location.hostname}:${port}`;
})();

function loadPosts() {
    fetch(`${apiBase}/posts`)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach(p => {
            list.innerHTML += `
                <div style="border:1px solid #ddd; padding:10px; margin:8px 0; border-radius: 8px;">
                    <div style="display:flex; justify-content:space-between;align-items:center;">
                        <div><strong>${p.title}</strong> <small>(${p.category || 'flowers'})</small></div>
                        <button onclick="deletePost(${p.id})" style="background:#ff5a86;color:#fff;border:none;padding:3px 8px;border-radius:6px;cursor:pointer;">Delete</button>
                    </div>
                    <div>${p.content}</div>
                    <div><strong>₱ ${p.price ? Number(p.price).toFixed(2) : '0.00'}</strong></div>
                    ${p.image ? `<img src="${p.image}" style="max-width:120px; margin-top:8px; border-radius:8px;"/>` : ''}
                </div>
            `;
        });
    });
}

function addPost() {
    const formData = new FormData();
    formData.append("title", document.getElementById("title").value);
    formData.append("content", document.getElementById("content").value);
    formData.append("category", document.getElementById("category").value);
    formData.append("price", document.getElementById("price").value || 0);
    const imageInput = document.getElementById("image");
    if (imageInput.files[0]) {
        formData.append("image", imageInput.files[0]);
    }

    fetch(`${apiBase}/posts`, {
        method: "POST",
        body: formData
    }).then(() => loadPosts());
}

function deletePost(id) {
    fetch(`${apiBase}/posts/${id}`, {
        method: "DELETE"
    }).then(() => loadPosts());
}

loadPosts();

function deletePost(id) {
    fetch(`${apiBase}/posts/${id}`, {
        method: "DELETE"
    }).then(() => loadPosts());
}

loadPosts();