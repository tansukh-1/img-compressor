const upload = document.getElementById("upload");
  const compressBtn = document.getElementById("compressBtn");
  const uploadPre = document.getElementById("uploadPre") 
  const compPreDiv = document.getElementById("compPreDiv")
  const infoSpan = document.getElementById("infoSpan");
  const sizeSpan = document.getElementById("sizeSpan");
  const loadingComp = document.getElementById("loadingComp");
  const loadingUpload = document.getElementById("loadingUpload");
  console.log("im up", uploadPre, "im copm",compPreDiv)
  let imageFile;

  upload.addEventListener("change", (e) => {
    imageFile = e.target.files[0];
     const uploadImgPre = document.createElement("img");
     if (!imageFile) { 
      return
     }
     compressBtn.style.display = "block";
     uploadPre.style.display = "flex";
     
     loadingComp.style.display = "none"
            uploadImgPre.src = URL.createObjectURL(imageFile);
            uploadImgPre.id = "uploadImgPre"
             /* uploadImgPre.style.width = "100%";
            uploadImgPre.style.height = "120%";
            uploadImgPre.style.objectFit = "contain";*/
            const beSize = imageFile.size;
            const presentSize = convertSize(beSize);
           uploadImgPre.onload = () => {
            sizeSpan.innerHTML = presentSize;
            loadingUpload.style.display = "none";
           }
            
uploadPre.appendChild(uploadImgPre);
  });

  compressBtn.addEventListener("click", () => {
    if (!imageFile) return alert("Please Choose Image!");

loadingComp.style.display = "block"
compPreDiv.style.display = "flex";
    const reader = new FileReader();
    console.log("reader", reader)
    reader.readAsDataURL(imageFile);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        // same size canvas
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
/*const impoInfo = document.getElementById("impoInfo");
impoInfo.style.marginTop = "25%";*/
       
        canvas.toBlob(
          (blob) => {
            const url = URL.createObjectURL(blob);
const sizeSpanAf = document.getElementById("sizeSpanAf");
const afSize = blob.size;
const compPresentSize = convertSize(afSize)
sizeSpanAf.innerHTML = compPresentSize;
            
            const copmPreImg = document.createElement("img");
            copmPreImg.src = url;
            copmPreImg.id = "copmPreImg";
            /*copmPreImg.style.width = "100%";
            copmPreImg.style.height = "120%";
            copmPreImg.style.objectFit = "contain";*/
            copmPreImg.onload = () => {
              loadingComp.style.display = "none"
            }
            compPreDiv.appendChild(copmPreImg);
            const link = document.getElementById("download");
            link.href = url;
            //link.download = "compressed.jpg";
            compPreDiv.appendChild(link);
           // link.click();
            //document.body.removeChild(link);
          },
          "image/jpeg",
          0.6 // quality 60%
        );
      };
    };
  compressBtn.disabled = true;
  });

  function convertSize(byts) {
const nowSize = (byts / 1024 / 1000).toFixed(1);
console.log("size", nowSize)
   if (nowSize < 1) {
    return (byts / 1000) + "KB";
   }
   else if (nowSize >= 1) {
    return nowSize + "MB";
   }
   console.log("byts formula",(byts / 1000) + "KB","byts value",byts)
  // Convert bits to bytes (1 byte = 8 bits)
  //const bytes = bits / 8;

  // Convert bytes to kilobytes (1 KB = 1024 bytes)
  //const kilobytes = bytes / 1024;

  // Convert kilobytes to megabytes (1 MB = 1024 KB)
  //const megabytes = kilobytes / 1024;

  
}

function menuControler() {
  const menu = document.getElementById("menu")
  const hamburger = document.getElementById("hamburger");
  const hamburgerIcon = document.getElementById("hamburgerIcon");
  const crossIcon = document.getElementById("crossIcon");
  
  if(crossIcon.style.display == "none") {
    crossIcon.style.display = "inline-block";
    hamburgerIcon.style.display = "none";
    menu.style.display = "flex";
    menu.classList.remove("slideOut");
    menu.classList.add("slideIn");
    console.log("run",crossIcon.style.display)
  }
   else {
     crossIcon.style.display = "none";
    hamburgerIcon.style.display = "inline-block";
    menu.classList.remove("slideIn");
    menu.classList.add("slideOut");
  }
}
