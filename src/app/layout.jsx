import './globals.css'
import NextTopLoader from 'nextjs-toploader';
import SideNav from './component/SideNav';
import SideFooter from './component/SideFooter';

export async function generateMetadata(){
    return{
        title:'Home',
        description: "This is Home Page",
        keywords: "Home, Jinna, NextJs",
        authore: "Jinna"
    }
}


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader 
         color='#269669'
         height={3}
         speed={200}/>
        <SideNav />
         {children}
        <SideFooter />
      </body>
    </html>
  );
}
