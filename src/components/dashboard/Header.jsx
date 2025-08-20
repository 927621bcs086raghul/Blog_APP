import React from 'react'
import Logo from '../../assets/Logo.svg'
import { Button, Flex } from 'antd'
import '../../styles/dashboard/Header.css'
const Header = () => {
  return (
    <div className='header'>
      
      <div className='page-navigater'>
        <Flex justify='center' align='center'gap={"40px"}>
        <img src={Logo} alt="logo" />
        
        <Button type='primary'>Dashboard</Button>
        <Button type='primary'>Posts</Button>
        </Flex>
      </div>
      <div>
        <img src="" alt="" className='profile-button'/>
      </div>
    </div>
  )
}

export default Header
