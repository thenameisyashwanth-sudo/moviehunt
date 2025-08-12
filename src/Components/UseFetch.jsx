import React, { useEffect, useState } from 'react'
import { useFetcher } from 'react-router-dom';

export const UseFetch = (apiPath, queryTerm) => {
  
  console.log("Fetch path",apiPath);
  const key="edacffbb00b450a8b2972167cbdb8827";
  const [data,setData]=useState([]);
  const url=`https://api.themoviedb.org/3${apiPath}?api_key=${key}&query=${queryTerm}`;

  useEffect(()=>{
    async function fetchMovie(){
        const response= await fetch(url);
        const result = await response.json();
        console.log(result);
        setData(result.results || []);
    }
    fetchMovie();
  },[url])
  return {data};
}
