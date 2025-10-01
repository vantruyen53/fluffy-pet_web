const linkItem = document.querySelectorAll('.link-item a[href^="#"]');
linkItem.forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    document.querySelectorAll('.table-container').forEach(card =>{card.classList.remove('active')});

    if (targetElement) {
        targetElement.classList.add('active');
        const offset = 180; // Khoảng trống 80px từ trên xuống
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
  });
});