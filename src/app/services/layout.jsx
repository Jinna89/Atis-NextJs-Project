export async function generateMetadata(){
    return{
        title: "Services",
        description: "This is Services Page",
        keywords: "Team, Jinna, NextJs",
        author: "Jinna",
    }
  }

const Layout = ({children}) => {
    return (
        <div>
            {children}
        </div>
    );
};

export default Layout;