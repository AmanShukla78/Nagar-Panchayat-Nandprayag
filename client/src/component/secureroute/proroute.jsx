import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
const Protect = ({chilren}) => {
  const navigate = useNavigate();
  const isAuthenticate = false;
  useEffect(()=>{
    if(!isAuthenticate) navigate('/signin')
  },[])
  return (
    <div>{chilren}</div>
  )
}

export default Protect