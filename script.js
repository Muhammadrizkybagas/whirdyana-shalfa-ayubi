
let myModal;

document.addEventListener('DOMContentLoaded', function() {
    myModal = new bootstrap.Modal(document.getElementById('certModal'));
});

/**
 * 
 * @param {string} title
 */
function showCert(title) {
    const modalTitle = document.getElementById('modalTitle');
    
    modalTitle.innerText = "Lorem Ipsum: " + title;

    myModal.show();
}

document.querySelectorAll('.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute('href'));
        if(section) {
            window.scrollTo({
                top: section.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

const certificateData = [
    { title: "Web Development", category: "LOREM 1", icon: "mdi-xml" },
    { title: "UI/UX Design", category: "LOREM 2", icon: "mdi-palette" },
    { title: "Database", category: "LOREM 3", icon: "mdi-database" },
    { title: "Mobile Dev", category: "LOREM 4", icon: "mdi-cellphone" },
    { title: "Data Science", category: "LOREM 5", icon: "mdi-chart-bar" },
    { title: "Cloud Computing", category: "LOREM 6", icon: "mdi-cloud" },
];

const cardsPerPage = 3;
let currentPage = 1;

// Modal
function openCertModal(title, imgSrc) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalImg').src = imgSrc;
    
    const myModal = new bootstrap.Modal(document.getElementById('certModal'));
    myModal.show();
}

document.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = document.getElementById('certificate');
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    });
});
function setupPagination() {
    const paginationRoot = document.getElementById('pagination-controls');
    paginationRoot.innerHTML = "";
    
    const pageCount = Math.ceil(certificateData.length / cardsPerPage);

    for (let i = 1; i <= pageCount; i++) {
        const li = document.createElement('li');
        li.className = `page-item ${currentPage === i ? 'active' : ''}`;
        li.innerHTML = `<button class="page-link" onclick="goToPage(${i})">${i}</button>`;
        paginationRoot.appendChild(li);
    }
}

function goToPage(page) {
    currentPage = page;
    displayCertificates(currentPage);
    
    document.getElementById('certificate').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
    displayCertificates(currentPage);
});