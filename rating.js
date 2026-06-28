function openModal(dishName) {
    document.getElementById("modal").style.display = "block";
    document.getElementById("modal-title").innerText = "Rate: " + dishName;
    document.getElementById("modal-description").innerText = "Share your experience with the " + dishName + ". Your feedback helps improve the canteen!";
  }
  
  function closeModal() {
    document.getElementById("modal").style.display = "none";
  }
  
  // Optional: Close modal if user clicks outside modal box
  window.onclick = function(event) {
    var modal = document.getElementById("modal");
    if (event.target == modal) {
      modal.style.display = "none";
    }
  }

const stars = document.querySelectorAll('.star');
let selectedRating = 0;

stars.forEach(star => {
  star.addEventListener('mouseover', () => {
    const value = parseInt(star.getAttribute('data-value'));
    highlightStars(value);
  });

  star.addEventListener('mouseout', () => {
    highlightStars(selectedRating);
  });

  star.addEventListener('click', () => {
    selectedRating = parseInt(star.getAttribute('data-value'));
    highlightStars(selectedRating);
  });
});

function highlightStars(rating) {
  stars.forEach(star => {
    const value = parseInt(star.getAttribute('data-value'));
    if (value <= rating) {
      star.classList.add('hovered');
    } else {
      star.classList.remove('hovered');
    }
  });
}

document.querySelector('.submit-button').addEventListener('click', () => {
    const feedbackText = document.querySelector('textarea').value;
  
    if (selectedRating === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'Please select a rating!',
          });
      return;
    }
  
    if (feedbackText.trim() === "") {
        Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'Please enter your feedback!',
          });
      return;
    }
   
    console.log("Submitted Rating:", selectedRating);
    console.log("Submitted Feedback:", feedbackText);

    Swal.fire({
        icon: 'success',
        title: 'Thank You!',
        text: 'Your feedback has been submitted successfully!',
        showConfirmButton: false,
        timer: 2000
      });

      setTimeout(() => {
        closeModal();
      }, 2000);
    });
      


function clearForm() {
    selectedRating = 0;
    highlightStars(0);
    document.querySelector('textarea').value = "";
  }
