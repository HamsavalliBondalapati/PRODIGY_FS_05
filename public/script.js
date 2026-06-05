async function loadPosts(){

    const response=await fetch("/posts");

    const posts=await response.json();

    const container=document.getElementById("posts");

    container.innerHTML="";

    posts.reverse().forEach(post=>{

        container.innerHTML+=`
        <div class="post">

            <h3>${post.username}</h3>

            <p>${post.caption}</p>

            <img src="/uploads/${post.image}">

            <p>❤️ ${post.likes}</p>

            <button onclick="likePost('${post._id}')">
                Like
            </button>

            <button onclick="sharePost()">
                Share
            </button>

            <input id="c${post._id}" placeholder="Comment">

            <button onclick="commentPost('${post._id}')">
                Comment
            </button>

            <div>
                ${post.comments.map(c=>`<p>${c}</p>`).join("")}
            </div>

        </div>
        `;
    });
}

async function likePost(id){

    await fetch(`/like/${id}`,{
        method:"POST"
    });

    loadPosts();
}

async function commentPost(id){

    const comment=document.getElementById(`c${id}`).value;

    await fetch(`/comment/${id}`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({comment})
    });

    loadPosts();
}

function sharePost(){

    alert("Post Shared");
}

loadPosts();