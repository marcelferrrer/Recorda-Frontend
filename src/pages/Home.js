import { Flex,Text,Button } from "@radix-ui/themes"
import { useNavigate } from "react-router"
import { Outlet ,Link} from "react-router-dom"
function Home() {
    const navigate=useNavigate()
   return(
     		<Flex direction="column" justify="center" height="100vh" align="center" gap="2">
			<Text size="2" align="center">Integra en minutos un sistema de agendamiento confiable en tu aplicación.</Text>
			<Link style={{width:"30%"}} to="/register"><Button size="2" style={{width:"100%"}} > Registrar</Button></Link>
      <Link style={{width:"30%"}} to="/login"><Button style={{width:"100%"}} variant="surface" size="2">Iniciar sesión</Button></Link>

		</Flex>
   ) 
}
export default Home