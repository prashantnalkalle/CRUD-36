const cl = console.log;
const inputform = document.getElementById('inputform')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const addpost = document.getElementById('addpost')
const updatepost = document.getElementById('updatepost')
const spinner = document.getElementById('spinner')

let postArr =[]

let Base_url =`https://crud-b-21-default-rtdb.asia-southeast1.firebasedatabase.app`

function tooltip(){
    $(function () {
        $('[data-toggle="tooltip"]').tooltip()
    })
}


function snackbar(msg,icon){
    swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

function getconfirmation(msg){
  return   Swal.fire({
        title: msg,
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    })
}

async function fetchposts (){
    spinner.classList.remove('d-none')
    try{
        confing_obj={
            method : "GET",
            body : null,
            headers:{
                "Content-Type" :"Application/json",
                Auth : "Token js"
            } 
        }

        let post_url = `${Base_url}/posts.json`

        let res = await fetch(post_url,confing_obj)
        if(res.ok){
            let data = await res.json()
            for (const key in data) {
                postArr.unshift({...data[key],id:key})
            }
            createposts(postArr)
        }
        
    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }

}

fetchposts()



function createposts(arr){
    let result = ''
    arr.forEach(ele =>{
        result +=`<div class="col-md-3 my-4" id =${ele.id}>
					<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${ele.title}">
							<h2>${ele.title}</h2>
						</div>
						<div class="card-body">
							<p>${ele.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-primary btn-sm "  onclick="onedit('${ele.id}')">Edit</button>
							<button class="btn btn-danger btn-sm "  onclick="onremove('${ele.id}')">Remove</button>

						</div>
					</div>
				</div>`
    })

    const cardcontainer = document.getElementById('cardcontainer')

    cardcontainer.innerHTML =result

    tooltip()
    spinner.classList.add('d-none')
}

async function onsubmit(ele){
    spinner.classList.remove('d-none')
    
    ele.preventDefault()

    let newobj = {
        title : title.value,
        body : body.value,
        userId : userId.value,
    }

    try{
        let confing_obj ={
            method : "POST",
            body : JSON.stringify(newobj),
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let post_url = `${Base_url}/posts.json`

        let res = await fetch(post_url,confing_obj)

        if(res.ok){
            let data = await res.json()
            newobj.id = data.name

            addnewcard(newobj)
        }

    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add('d-none')
    }
}


function addnewcard(res){
    let div = document.createElement('div')
    div.className = 'col-md-3 my-4'
    div.id = res.id


    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.title}">
							<h2>${res.title}</h2>
						</div>
						<div class="card-body">
							<p>${res.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-primary btn-sm " id="editbtn" onclick="onedit('${res.id}')">Edit</button>
							<button class="btn btn-danger btn-sm " id="deletebtn" onclick="onremove('${res.id}')" >Remove</button>

						</div>
					</div>`


    const cardcontainer = document.getElementById('cardcontainer')

    cardcontainer.prepend(div)

    tooltip()

    inputform.reset()
    snackbar(`The New Post id ${res.id} is added successfull!!`,'success')


}


async function onedit(id){
    spinner.classList.remove('d-none')
    try{
        let editId = id
        localStorage.setItem('EditId',editId)
        let Post_url = `${Base_url}/posts/${editId}.json`

        let confing_obj = {
            method : "GET",
            body :null,
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res = await fetch(Post_url,confing_obj)
        
        if(res.ok){
            let data = await res.json()
            fetchdata(data)
        }

    }
    catch(err){
        snackbar(err,'error')
    }
    finally{
        spinner.classList.add("d-none")
    }

}

function fetchdata(res){
    title.value = res.title
    userId.value = res.userId
    body.value  = res.body

    addpost.classList.add('d-none')
    updatepost.classList.remove('d-none')

    inputform.scrollIntoView({
        behavior : 'smooth',
        block : 'start'
    })
}

async function onupdate(){
   try{
        let updateId = localStorage.getItem('EditId')
        spinner.classList.remove('d-none')

        let updateObj ={
            title : title.value,
            body : body.value,
            userId : userId.value,
            id : updateId
        }

        let PUT_url = `${Base_url}/posts/${updateId}.json`

        let confing_obj = {
            method : "PUT",
            body : JSON.stringify(updateObj),
            headers :{
                "Content-Type" : "Application/json",
                Auth : "Token"
            }
        }

        let res =  await fetch(PUT_url,confing_obj)

        if(res.ok){
            let data = await res.json()

            upadteOnUI(data)

        }
   }
   catch(err){
    snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')
   }
 
}

function upadteOnUI(res){
    let div = document.getElementById(res.id)
    div.innerHTML = `<div class="card h-100">
						<div class="card-header" data-toggle="tooltip" data-placement="top" title="${res.title}">
							<h2>${res.title}</h2>
						</div>
						<div class="card-body">
							<p>${res.body}</p>
						</div>
						<div class="card-footer d-flex justify-content-between">
							<button class="btn btn-primary btn-sm " id="editbtn" onclick="onedit('${res.id}')">Edit</button>
							<button class="btn btn-danger btn-sm " id="deletebtn" onclick="onremove('${res.id}')" >Remove</button>

						</div>
					</div>`

    addpost.classList.remove('d-none')
    updatepost.classList.add('d-none')

    snackbar(`The Post With Id ${res.id} Is Updated Successfull`,'success')

    tooltip()
    inputform.reset()

    div.scrollIntoView({
        behavior : 'smooth',
        block : 'center'
    })

    div.classList.add('highlight')
    setTimeout(() => {
        div.classList.remove('highlight')
    }, 4000);


    
}


async function onremove(id){
   try{
        let removeId = id
        let res = await getconfirmation(`Are You Sure You Want To Remove Post With Id ${id}?`)
        if(res.isConfirmed){
            let removeURL  = `${Base_url}/posts/${removeId}.json`

            let confing_obj ={
                method : "DELETE",
                body : null,
                headers :{
                    "Content-Type" : "Application/json",
                    Auth : "Token"
                }
            }

            let res2 = await fetch(removeURL,confing_obj)

            if(res2.ok){
                let res3 = await res2.json()

                removeFormUI(removeId)
            }

        }

   }
   catch(err){
        snackbar(err,'error')
   }
   finally{
    spinner.classList.add('d-none')

   }
}

function removeFormUI(id){
    document.getElementById(id).remove()
    snackbar(`The Post With ID ${id} is Removed `,'success')

    inputform.scrollIntoView({
        behavior :'smooth',
        block : 'start'
    })
}

inputform.addEventListener('submit',onsubmit)
updatepost.addEventListener('click',onupdate)