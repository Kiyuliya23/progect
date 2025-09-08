const mainImage = document.getElementById('mainImage');
const thumbnails = document.getElementById('thumbnails');

const images = [
"https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_rannej_vesnoj_v_lesu_ki200102.jpg",
"https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_v_lesnoj_tishi_ki200106.jpg",
"https://ar.culture.ru/attachments/attachment/preview/5d318a999679aa1b2cd218f6-preview.jpg",
"https://fotogora.ru/img/blog/big/2019/12/3/15987.jpg",
"https://artworld.ru/images/cms/content/catalog2/kartina_v_interier_pejzazh_maslom_rannej_vesnoj_v_lesu_ki200102.jpg",
];

let currentIndex = 0;

 function showImage(index) {
  mainImage.src = images[index];
  document.querySelectorAll('.thumbnail').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === index);
  });
}


 images.forEach((src, i) => {
  const img = document.createElement('img');
  img.src = src;
  img.className = 'thumbnail';
  img.addEventListener('click', () => {
    currentIndex = i;
    showImage(i);
  });
  thumbnails.appendChild(img);
});

showImage(currentIndex);