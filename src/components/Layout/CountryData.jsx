
import { useEffect, useTransition,useState } from "react";
import { Loader } from "./UI/Loader";
import { CountryCard } from "./CountryCard";
import { getCountryData } from "../../api/postApi";

export const Country = () =>{
    const[isPending, startTransition] = useTransition();
    const [countries, setCountries] = useState([]);

    useEffect(() => {
     startTransition(async () =>{
        const res = await getCountryData();
        setCountries(res.data);
     });
    
    }, []);
    if(isPending) return <Loader/>;
    return (
        <section className="country-section">
            <ul className="grid grid-four-cols">{
                countries.map((curCountry, index) =>{
            return <CountryCard country=
{curCountry}  key={index} />;
                })
                }
            </ul>
        </section>
    );
}