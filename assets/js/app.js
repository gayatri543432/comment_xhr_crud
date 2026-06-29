
    const cl=console.log;
    const commentForm=document.getElementById('commentForm')
    const commentContainer=document.getElementById('commentContainer')
    const namecontrol=document.getElementById('name')
    const bodycontrol=document.getElementById('body')
    const emailcontrol=document.getElementById('email')
    const postIdcontrol=document.getElementById('postId')
    const addBtn=document.getElementById('addBtn')
    const updateBtn=document.getElementById('updateBtn')

    const spinner=document.getElementById('spinner')

    let commentArr=[];

    let BASE_URL='https://jsonplaceholder.typicode.com'
    let POST_URL=`${BASE_URL}/comments`

    function snackbar(msg,i){
        Swal.fire({
            title:msg,
            icon:i,
            timer:3000
        })
    }

    function fetchComments(){
        spinner.classList.remove('d-none')
        let xhr=new XMLHttpRequest()
        xhr.open('GET',POST_URL)
        xhr.send(null)
        xhr.onload=function(){
            if(xhr.status>=200 && xhr.status<=299){
                let res=JSON.parse(xhr.response)
                commentArr=res
                templating(res.reverse())
                $('[data-toggle="tooltip"]').tooltip();
            }else{
                snackbar(err,'error')
            }
            spinner.classList.add('d-none')
        }
    }
    fetchComments()

    function templating(arr){
        let res='';
        arr.forEach(c=>{
        res+= `<div class="col-md-3 mt-5" id="${c.id}">
                    <div class="card h-100">
                        <div class="card-header">
                                <h3 data-toggle="tooltip"
                                    data-placement="top"
                                    title="${c.name}">
                                    ${c.name}
                                </h3>

                        </div>
                        <div class="card-body">
                            <b>${c.email}</b>
                            <p>${c.body}</p>
                        </div>
                        <div class="card-footer  d-flex justify-content-between">
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary"
                            onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger"
                            onclick="onRemove(this)"></i>
                        </div>
                    </div>
                </div>`


        })
        commentContainer.innerHTML=res
    }

    function  onSubmitComment(eve){
            eve.preventDefault();
            let new_comment={
            name: namecontrol.value,
                email:emailcontrol.value,
                body:bodycontrol.value,
                postId:postIdcontrol.value
            }
            spinner.classList.remove('d-none')
            let xhr=new XMLHttpRequest();
            xhr.open('POST',POST_URL)
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.send(JSON.stringify(new_comment));
            xhr.onload=function(){
                if(xhr.status>=200 && xhr.status<=299){
                    let res=JSON.parse(xhr.response)
                    let card=document.createElement('div')
                    card.className='col-md-3 mt-5'
                    card.id=res.id;
                    card.innerHTML=`<div class="card h-100">
                        <div class="card-header">
                                <h3 data-toggle="tooltip"
                                    data-placement="top"
                                    title="${res.name}">
                                    ${res.name}
                                </h3>

                        </div>
                        <div class="card-body">
                            <b>${res.email}</b>
                            <p>${res.body}</p>
                        </div>
                        <div class="card-footer  d-flex justify-content-between">
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary"
                            onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger"
                            onclick="onRemove(this)"></i>
                        </div>
                    </div>`
                    commentContainer.prepend(card);
                    $('[data-toggle="tooltip"]').tooltip();
                    commentForm.reset()
                    snackbar(`The Comment with Id ${card.id} created successfully..`,'success')
                }else{
                    snackbar(`something went wrong..`,'error')
                }
                spinner.classList.add('d-none')
            }
    }

    function onRemove(ele){
        Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed) {
        
        let Remove_ID=ele.closest('.col-md-3').id
        let Remove_url=`${BASE_URL}/comments/${Remove_ID}`
        spinner.classList.remove('d-none')
        let xhr=new XMLHttpRequest()
        xhr.open('DELETE',Remove_url)
        xhr.send(null)
        xhr.onload=function(){
            if(xhr.status>=200 && xhr.status<=299){
                document.getElementById(Remove_ID).remove()

                snackbar(`The Comment with Id ${Remove_ID} Remove successfully`,'success')
            }else{
            snackbar("Something went wrong", "error");
           }

            spinner.classList.add('d-none')
        }
    }
        

    });
    }
    function onEdit(ele){
        spinner.classList.remove('d-none')
        let edit_id=ele.closest('.col-md-3').id
        localStorage.setItem('edit_id',edit_id)
        let edit_url=`${BASE_URL}/comments/${edit_id}`
        let xhr=new XMLHttpRequest()
        xhr.open('GET',edit_url)
        xhr.send(null)
        xhr.onload=function(){
            
            if(xhr.status >= 200 && xhr.status<=299){
                let res=JSON.parse(xhr.response)
                namecontrol.value=res.name;
                emailcontrol.value=res.email;
                bodycontrol.value=res.body;
                postIdcontrol.value=res.postId;

                commentForm.scrollIntoView({
                    behavior:'smooth',
                    block:'center'
                })
                addBtn.classList.add('d-none')
                updateBtn.classList.remove('d-none')
               
                
            }else{
            snackbar("Something went wrong", "error");
                     }
              spinner.classList.add('d-none')
        }
           


    }
    function onupdate(){
        spinner.classList.remove('d-none')

        let update_id=localStorage.getItem('edit_id')
        let update_url=`${BASE_URL}/comments/${update_id}`
        let update_obj={
            name :namecontrol.value,
            email:emailcontrol.value,
            body:bodycontrol.value,
            postId:postIdcontrol.value,
            id:update_id
        }

        let xhr=new XMLHttpRequest()
        xhr.open('PATCH',update_url)
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send(JSON.stringify(update_obj));
        xhr.onload=function(){
            if(xhr.status>=200 && xhr.status<=299){
            let res=JSON.parse(xhr.response)
            let col= document.getElementById(update_id)
            let heading = col.querySelector('.card-header h3');

            heading.innerHTML = update_obj.name;
            heading.setAttribute('title', update_obj.name);
            
            $(heading).tooltip('dispose').tooltip();
            col.querySelector('.card-body b').innerHTML=update_obj.email
            col.querySelector('.card-body p').innerHTML=update_obj.body

                commentForm.reset()

                col.classList.add('bg')
                col.scrollIntoView({
                    behavior:'smooth',
                    block:'center'
                })

                setTimeout(() => {
                col.classList.remove('bg')
                    
                }, 3000);

                addBtn.classList.remove('d-none')
                updateBtn.classList.add('d-none')
                snackbar(`The comment Updated successFully`,'success')
            }else{
            snackbar("Something went wrong", "error");
        }
        spinner.classList.add('d-none')
        }
    }
    commentForm.addEventListener('submit',onSubmitComment)
    updateBtn.addEventListener('click',onupdate)