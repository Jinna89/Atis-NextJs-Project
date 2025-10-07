export async function generateMetadata(){
    return{
        title: "Projects",
        description: "This is Projects Page",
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