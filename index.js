const api_url = `http://localhost:3000/api/notes`
const container = document.querySelector(".container")
const submit_btn = document.querySelector(".submit-btn")
const title_input = document.querySelector("#input-title")
const content_input = document.querySelector("#input-content")
const delete_btn = document.querySelector('.delete-btn')
const edit_btn = document.querySelector('.edit-btn')

//Primary notes fetching
async function getPosts() {
  try {
    const response = await fetch("http://localhost:3000/api/notes");
    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Error:", error);
  }
}

//reflecting notes in frontend
const addData = async () =>{
  const Data = await getPosts();
  const notes = await Data.data;
  notes.forEach((note,i)=>{
    container.innerHTML+= `
    <div key=${i} class="note-div">
      <h2 class='note-id' data-id="${note.id}"  >${note.id}</h2>
      <h1 class='note-title' data-id="${note.id}" id="title${note.id}">${note.title}</h1>
      <h3 class='note-content' data-id="${note.id}" id="content${note.id}">${note.content}</h3>
      <button class='edit-btn' data-id="${note.id}">EDIT</button>
      <button class='delete-btn' data-id="${note.id}">DELETE</button>
    </div>
    `
  })
  
}


addData()


//adding new notes 
submit_btn.addEventListener("click",async (e)=>{
  if(submit_btn.value==="Edit note") return;
  e.preventDefault;
  console.log("btn clicked",title_input.value,content_input.value)
  try {
    const res = await fetch(api_url,{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        "title":title_input.value,
        "content":content_input.value,
      })
    })

    const data = await res.json
    console.log("response :",data)
  } catch (error) {
    console.log("error :",error)
  }
  
})

//Edit and Delete functionality 
container.addEventListener("click",async (e) => {
  //Edit 
  if (e.target.classList.contains("edit-btn")) {
    const id = e.target.dataset.id;
    const org_content =document.querySelector(`#content${id}`)
    const org_title =document.querySelector(`#title${id}`)
    title_input.value= org_title.innerHTML;
    content_input.value=org_content.innerHTML;
    submit_btn.value = "Edit note"

    submit_btn.addEventListener("click",async (e)=>{
      const res = await fetch(`${api_url}/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json",
      },
      body:JSON.stringify({
        "title":title_input.value,
        "content":content_input.value,
      })
    })
    })
  }
  //Delete
  if (e.target.classList.contains("delete-btn")) {
    console.log("Delete clicked");
    try {
      const id = e.target.dataset.id;
      const res = await fetch(`${api_url}/${id}`,{
        method:"DELETE"
      })
  
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.log(error)
    } 
  }
});



