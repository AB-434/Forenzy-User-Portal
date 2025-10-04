import Card from './components/Card';
import { LuShield } from "react-icons/lu";
import { FiLock } from "react-icons/fi";
import { IoEyeOutline } from "react-icons/io5";
import { IoWarningOutline } from "react-icons/io5";
import { getCurrentUser } from './utils/auth';
import './css/Step1.css'

function Step1(props) {
    const user = getCurrentUser();
    const companyName = user?.company || 'your business';
    
    let cards =[
        {
            icon:<FiLock size={50} color='#00aaff' style={{backgroundColor:'#0c3047'}}/>,
            title:"Advanced Security",
            desc:"State-of-the-art protection against modern cyber threats",
            bgColor:'#0c3047'
        },
        {
            icon:<IoEyeOutline  size={50} color='#c462f5' style={{backgroundColor:'#352247'}}/>,
            title:"24/7 Monitoring",
            desc:"Continuous surveillance and real-time threat detection",
            bgColor:'#352247'
        },
        {
            icon:<IoWarningOutline  size={50} color='#edbd31' style={{backgroundColor:'#3f371e'}}/>,
            title:"Instant Alerts",
            desc:"Immediate notifications for any security incidents",
            bgColor:'#3f371e'
        }
    ];

  return (
    <div className='body1'>
            <LuShield className='shield'/>
            <h1 className='heading'>Welcome to Forenzy</h1>
            <p className='description'>Comprehensive cybersecurity solutions to protect {companyName}'s digital assets. Let's secure your business with industry-leading protection services.</p>
            <div className='cards'>
            {
                cards.map((card,idx)=>{
                    return(
                        <Card key={idx} icon={card.icon} title={card.title} desc={card.desc} bgColor={card.bgColor}/>
                    )
                })
            }
            </div>
            <button onClick={props.incCompIndex}>Get Started</button>
        </div>
  )
}

export default Step1