export async function generateMetadata(){
    return{
        title: "Testimonials",
        description: "This is Testimonials Page",
        keywords: "Team, Jinna, NextJs",
        author: "Jinna",
    }
  }

const Layout = ({children}) => {
  return (
    <div>
        {children}
    </div>
  )
}

export default Layout