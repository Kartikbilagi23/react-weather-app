import { useState } from "react";
function Searchbar({onSearch}){
    const [city, setcity] = useState("");
    const handlesubmit=(e)=>{
        e.preventDefault();
        if (city.trim()!=="") {
            onSearch(city);
            setcity("");
        }
    }
return (
        <form onSubmit={handlesubmit}>
            <input type="text" placeholder="Enter City.." value={city} onChange={(e)=>setcity(e.target.value)}/>
            <button type="submit">Search</button>
        </form>
    )
};
export default Searchbar;