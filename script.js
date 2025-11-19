let btn = document.querySelector('button')
let h2 = document.querySelector('h2')
let progress = document.querySelector('.progress')
let cont = document.querySelector('.container')
let grow= 0



btn.addEventListener('click',function(){
    let a = setInterval(() => {
    btn.disabled = true
    btn.style.opacity = '0.5'
    grow++
    h2.innerHTML = grow+'%'
    progress.style.width = grow+'%'
        
    }, 30);

    setTimeout(()=>{
    clearInterval(a)
    btn.innerHTML = 'Downloaded'
    btn.style.color = 'white'
    let h3 =document.createElement('h3')
    h3.innerHTML = "Your download is complete!!";
    h3.style.color = 'yellow    '
    h3.style.fontSize = '30px'
    h3.style.padding = '30px 30px 30px 50px'
    cont.appendChild(h3)
    },3000)
    
})