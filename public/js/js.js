
let table = new DataTable('.datatablecreate');



//for change 

const preloader = document.querySelector(".forhide");
const preloafile = document.querySelector(".updatepreload");

preloader.onchange = (e) =>{
    const files = URL.createObjectURL(e.target.files[0] )
        preloafile.setAttribute("src", files)
   
}