
export async function generateMetadata(){
    return{
        title: "Team",
        description: "This is Team Page",
        keywords: "Team, Jinna, NextJs",
        author: "Jinna",
    }
}


const layout = ({children}) => {
  return (
    <div>
        {children}
    </div>
  )
}

export default layout