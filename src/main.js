import "@fortawesome/fontawesome-free/css/all.min.css";
const BASEURL = "http://localhost:5001";
const APIURL = "/api/countries";
const countriesEl = document.querySelector("#countries-container");
const regionSelectionEl = document.querySelector("#Region");
const searchBoxEl = document.getElementById("searchBox");
let filterCountries =[];
let searchFilter = [];

const getCountries = async ()=>{
    const response = await fetch(`${BASEURL}${APIURL}`,{method:"get"});
    return response.json();
}

const countriesList = await getCountries();
console.log(countriesList);

const showCountriesList = (list)=>{
    countriesEl.textContent="";
    list.forEach(country => {

    const listItem = document.createElement('li');
    listItem.classList.add('h-100', 'bg-bg-box', 'dark:bg-bg-box-dark', 'p-8', 'rounded-md');

    const countryName = document.createElement('h3');
    countryName.classList.add('mb-4', 'font-extrabold', 'text-[18px]');
    countryName.textContent = country.name.common;
    listItem.appendChild(countryName); 

    const population = document.createElement('p');
    population.classList.add('mb-2');
    population.textContent = `Population: ${country.population}`;
    listItem.appendChild(population); 

    const region = document.createElement('p');
    region.classList.add('mb-2');

    region.textContent = `Region: ${country.region || ' '}`; 
    listItem.appendChild(region);

    const capital = document.createElement('p');
    capital.classList.add('mb-2');
   
    capital.textContent = `Capital: ${country.capital || ' '}`; 
    listItem.appendChild(capital);
    countriesEl.appendChild(listItem);
});
}

showCountriesList(countriesList);

regionSelectionEl.addEventListener("change", ()=>{
        const selectedItem = regionSelectionEl.value;
         filterCountries = countriesList.filter( country =>{ 
         if(selectedItem == "All"){return country}
        return country.region === selectedItem;
        }  )
        console.log(filterCountries);

        showCountriesList(filterCountries);

    })

   searchBoxEl.addEventListener("input", (e)=>{
    // console.log(countriesList);
    const searchText = e.target.value.toLowerCase();
    console.log(searchText);
    if(filterCountries){
      searchFilter = filterCountries.filter(country=>{
      return country?.name?.common.toLowerCase().includes(searchText);
    })
    }
    else{
      searchFilter = countriesList.filter(country=>{
      return country?.name?.common.toLowerCase().includes(searchText);
    })
    }
  
     console.log(searchFilter);
     showCountriesList(searchFilter);
   })