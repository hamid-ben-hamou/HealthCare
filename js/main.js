// multi used vars

//  pop add pation
let btnOpenPop1 = document.querySelector('nav .nav-btns .add-patient-btn');
let btnClosePop1 = document.querySelector('.pup-add-patient .title .close');
let popupAddPatientElem = document.querySelector('.pup-add-patient');

// open
btnOpenPop1.addEventListener('click' , () => {
    
    popupAddPatientElem.classList.toggle('opened');
    
});

// close
btnClosePop1.addEventListener('click' , () => {

    popupAddPatientElem.classList.toggle('opened');

});

// add pations inputs 
let inptName = document.getElementById('patient-name');
let inptLastN = document.getElementById('patient-lastname');
let inptAge = document.getElementById('patient-age');
let inptSex = document.getElementById('patient-sex');
let inptServise = document.getElementById('patient-servise');
let inptAdresse = document.getElementById('patient-adresse');
let allInputsPatient = [inptName, inptLastN, inptAge, inptSex, inptServise, inptAdresse];

// popup error
let showPopError = (e) => {

    let popupErrorElm = document.querySelector('.error-pop');
    let popupErrortxt = document.querySelector('.error-pop p');

    popupErrorElm.classList.add('showed');
    popupErrorElm.classList.remove('hide');
    popupErrortxt.innerHTML = e;
    
    setTimeout(() => {

        popupErrorElm.classList.add('hide');
        popupErrorElm.classList.remove('showed');
        
    }, 2000);


}

let btnAddPatient = document.querySelector('.pup-add-patient .send-data-btn');

btnAddPatient.addEventListener('click', () => {
    
    let allFilled = [...allInputsPatient].every(inpt => inpt.value.trim() !== "");

    if (!allFilled) {
        let txt = "Veuillez remplir tous les champs";

        showPopError(txt);
    } else {

        let allPatient = JSON.parse(localStorage.getItem("patientInfoData")) || [];
        
        // to get current time,
        let now = new Date();
    
        let patientTime = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    
        let patientDate = now.toLocaleDateString('en-GB');
    
        let patient = {
    
            patient_id: allPatient.length,
            patient_time: patientTime,
            patient_date: patientDate,
            firstName: inptName.value,
            lastName: inptLastN.value,
            age: inptAge.value,
            sex: inptSex.value,
            servise: inptServise.value,
            adresse: inptAdresse.value,
    
        }
    
        allPatient.push(patient);
    
        localStorage.setItem('patientInfoData', JSON.stringify(allPatient));

        location.reload();

    }


})

// add patient cards to home
let allPatientData = JSON.parse(localStorage.getItem('patientInfoData')) || [];
let numberOfCards = allPatientData.length;
let cardsParentElem = document.querySelector('.body .patients');

for(let i = 0; i < numberOfCards; i++) {

    let patient_id = allPatientData[i].patient_id;
    let firstName = allPatientData[i].firstName;
    let lastName = allPatientData[i].lastName;
    let age = allPatientData[i].age.length === 4 ? (new Date().getFullYear() - allPatientData[i].age) : allPatientData[i].age;
    let sex = allPatientData[i].sex;
    let servise = allPatientData[i].servise;
    let adresse = allPatientData[i].adresse;
    let patient_time = allPatientData[i].patient_time;
    let patient_date = allPatientData[i].patient_date;

    let cardContent = `
    <span class="delet-card"><i class="fa-solid fa-trash"></i></span>
    <div class="serves-type text-center">
                        <p class="m-0">Serves: ${servise}</p>
                    </div>

                    <div class="info-card d-flex align-items-center justify-content-between ">

                        <div class="info">
                            <h2>${firstName + " " + lastName}</h2>
                            <p>Diagnostic: </p>
                            <p>Age: ${age} ans.</p>
                        </div>

                        <div class="regestred-date">
                            <p class="m-0">Data d'entree:</p>
                            <span class="date-of">${patient_date}</span>
                        </div>

                    </div>
                            <div class="last-vital-signs d-inline justify-content-center gap-3">
    <p class="danger">TA: <span class="TA-sign">12/68</span></p>
    <p>FC: <span class="TA-sign">68 btt/min</span></p>
    <p>FR: <span class="TA-sign">25</span></p>
    <p>SPO2: <span class="TA-sign">98%</span></p>
    <p>T*: <span class="TA-sign">37*c</span></p>
</div>`;

    let boxCard = document.createElement('div');
    boxCard.classList.add('card');
    boxCard.classList.add('shadow');
    boxCard.classList.add('p-3');
    boxCard.classList.add('mb-3');
    boxCard.innerHTML = cardContent;

    cardsParentElem.append(boxCard);

}
// delet card
let deletBtn = document.querySelectorAll('.card .delet-card');

if (deletBtn) {
    
    deletBtn.forEach(e =>{

        e.addEventListener('click', handelDeletCardData());


    })
    

}

// pagination system
let cardsNumber = cardsParentElem.childElementCount;
let cardsArr = Array.from(cardsParentElem.children);

let numberOfPages = Math.ceil(cardsNumber / 6);

let paginationElem = document.querySelector('.pagination-element');
let paginationCurrentPage = document.querySelector('.pagination-element .pagination .bollets-controle .current-page');
let paginationAllPageNumber = document.querySelector('.pagination-element .pagination .bollets-controle .pagesNumber');
let btnNestPage = document.getElementById('nextPage');
let btnPrevousPage = document.getElementById('previousPage');


if (cardsNumber > 5) {
    
    paginationElem.classList.add('d-block');
    paginationElem.classList.remove('d-none');
    // ceat auto bollets

    // add number of pages
    paginationAllPageNumber.innerHTML = numberOfPages;

    // function of next page
    let nextPageFunc = () => {

        // paginationCurrentPage.innerHTML = currentNum;
        paginationCurrentPage.innerHTML++;
        if (paginationCurrentPage.innerHTML == (numberOfPages + 1)) {
            paginationCurrentPage.innerHTML = 1;
        }

    }
    // function of Previous page
    let previousPageFunc = () => {

        // paginationCurrentPage.innerHTML = paginationCurrentPage.innerHTML;
        paginationCurrentPage.innerHTML--;
        if (paginationCurrentPage.innerHTML == 0) {
            paginationCurrentPage.innerHTML = 12;
        }

    }

    btnNestPage.addEventListener('click', () => {

        nextPageFunc();
        showPatientCard();
        
    });
    btnPrevousPage.addEventListener('click', () => {
        
        previousPageFunc();
        showPatientCard();

    });

    // function to show patient cards

    // hide all elemtns
    cardsArr.forEach(e => {

        e.classList.add('d-none')
        
    })
    cardsArr.slice(0, 6).forEach(e => {
        e.classList.remove('d-none');
    });
    
    
    
    let showPatientCard = () =>{
        
        let currentPage = Number(paginationCurrentPage.innerHTML);
        let itemperPage = 6;
        let start = (currentPage - 1) * itemperPage;
        let end = start + itemperPage;
        cardsArr.forEach(e => {
            e.classList.add('d-none');
            
        });
        cardsArr.slice(start, end).forEach(e => {
            e.classList.remove('d-none');
            
        });

    }
    
    
} else {

    paginationElem.classList.remove('d-block');
    paginationElem.classList.add('d-none');

}





// [{"patient_id":0,"patient_time":"7:40 PM","patient_date":"20/12/2025","firstName":"hamidxxx","lastName":"ben","age":"11","sex":"Male","servise":"Cardiologie","adresse":"Rue Bouizakrane, Casablanca, Morocco"},{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// },{
//     "patient_id": 0,
//     "patient_time": "7:40 PM",
//     "patient_date": "20/12/2025",
//     "firstName": "hamidxxx",
//     "lastName": "ben",
//     "age": "11",
//     "sex": "Male",
//     "servise": "Cardiologie",
//     "adresse": "Rue Bouizakrane, Casablanca, Morocco"
// }]