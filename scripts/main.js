// fetching data from json file
fetch('data/content.json')
  .then(res => res.json())
  .then(data => {

    // getting data for section 1 using json
    const img1 = document.getElementById('img-1');
    img1.src = data.sections[0].image;
    img1.alt = data.sections[0].alt;

    // getting data for section 2 using json
    const stacked = document.getElementById('stacked-images');
    data.sections[1].images.forEach(imgData => {
    const img = document.createElement('img');
    img.src = imgData.src;
    img.alt = imgData.alt;
    stacked.appendChild(img);
    });

    // getting data for section 3 in gallery block using json
    const contentsDiv = document.getElementById('text-contents');
      data.sections[2].contents.forEach((word, index) => {
      let element;
        if (index === 0) {
          element = document.createElement('h1');
        } else {
          element = document.createElement('p'); 
        }

        element.textContent = word;
        element.className = `content-word word-${index + 1}`;
        contentsDiv.appendChild(element);
        
    });

    // getting the 3 column title from json and apply styling
    const boxesTitleEl = document.getElementById('boxes-title');
    boxesTitleEl.textContent = data.boxesTitle;
    boxesTitleEl.classList.add('sec-title');


    // getting 3 column data and adding some element and styling
    const boxesContainer = document.getElementById('boxes-container');
    data.boxes.forEach(box => {
      const boxDiv = document.createElement('div');
      boxDiv.className = 'box';

      const link = document.createElement('a');
      link.href = box.url || '#';
      link.rel = 'noopener noreferrer';
      link.style.display = 'block';

      const img = document.createElement('img');
      img.src = box.image;
      img.alt = box.title;

      const title = document.createElement('h3');
      title.textContent = box.title;
      title.classList.add('title');

      const desc = document.createElement('p');
      desc.textContent = box.description;
      desc.classList.add('desc');

      link.appendChild(img);
      link.appendChild(title);
      link.appendChild(desc);

      boxDiv.appendChild(link);

      boxesContainer.appendChild(boxDiv);
    });

    // add listening event for anchor clicks
    boxesContainer.addEventListener('click', (event) => {
      const link = event.target.closest('a');

      if (link && boxesContainer.contains(link)) {
        // preventin going up when card clicked or creating new tab
        event.preventDefault();

        // showing the clicked item on console
        console.log('anchor element clicked:', link);
        console.log('this is the link:', link.href);
      }
    });

    // slide from top effect using setimeout
    const galleryBoxes = document.querySelectorAll('#gallery-block .box');
    galleryBoxes.forEach((box, index) => {
      setTimeout(() => {
        box.classList.add('show');
      }, index * 200); // each gallery box slides 200ms after the previous
    });
    

    const cardBlock = document.getElementById('card-block');
    setTimeout(() => {
      cardBlock.classList.add('show');

     // cards block slide-in using setimeout
      const boxes = document.querySelectorAll('#boxes-container .box');
      boxes.forEach((box, index) => {
        setTimeout(() => {
          box.classList.add('show');
        }, index * 200); // each gallery box slides 200ms after the previous
      });

    }, 500); // delay so card block animates after gallery

    // call the function modal
    setupModal();

  })
  
  .catch(err => console.error(err));


  function setupModal() {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeModalBtn = document.getElementById("closeModalBtn");

    // setting images from gallery block clickable with modal and rendering images from json
    document.querySelectorAll("#img-1, #stacked-images img").forEach(img => {
      img.addEventListener("click", () => {
        modal.classList.add("show");
        modalImg.src = img.src; 
        modalImg.alt = img.alt;
      });
    });
  
    // function on closing the modal
    closeModalBtn.addEventListener("click", () => {
      modal.classList.remove("show");
    });

    // function when tapping outside the image to close the modal
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("show");
      }
    });

    // function when esc keydown modal will close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("show")) {
        modal.classList.remove("show");
      }
    });

  }


