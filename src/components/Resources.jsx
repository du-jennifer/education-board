import Resource from './Resource'
const Resources = () => {
    return (
        <div className="Resources-Grid"> 
            <Resource 
                title='CodePen'
                description='Development environment for rapid prototyping, testing, and discovering front-end code'
                link='http://codepen.io/'
                image='./src/images/codepen.png'
            /> 
            <Resource 
                title='freeCodeCamp'
                description='Interactive platform to learn how to write code and build hands-on projects'
                link='https://www.freecodecamp.org/'
                image='./src/images/freeCodeCamp.svg'
            /> 
            <Resource 
                title='regex101'
                description='Interactive tool to test, debugg, and learn regular expressions'
                link='https://regex101.com/'
                image='./src/images/regex101.png'
            /> 
            <Resource 
                title='roadmap.sh'
                description='Recommends roadmaps and educational content to help guide developers through different role selections'
                link='https://roadmap.sh/'
                image='./src/images/roadmap_sh.png'
            /> 
            <Resource 
                title='The Odin Project'
                description='Full stack curriculum that helps developers learn and build a strong portfolio of projects'
                link='https://www.theodinproject.com/'
                image='./src/images/theOdinProject.png'
            /> 
            <Resource 
                title="HarvardX: CS50's Introduction to Computer Science"
                description='Introductory course to computer science and the art of programming'
                link='https://www.edx.org/learn/computer-science/harvard-university-cs50-s-introduction-to-computer-science'
                image='./src/images/edx.svg'
            /> 
            <Resource 
                title='LeetCode'
                description='Development environment for rapid prototyping, testing, and discovering front-end code'
                link='https://leetcode.com/'
                image='./src/images/LeetCode.png'
            /> 
            <Resource 
                title='Open Source Society University'
                description='Complete community-curated computer science curriculum that matches a full university degree'
                link='https://github.com/ossu/computer-science'
                image='./src/images/ossu.png'
            /> 
            <Resource 
                title='CodePath'
                description='Non-profit organization that partners with colleges and employers to provide software engineering and cybersecurity courses to help underrepresented students'
                link='https://www.codepath.org/'
                image='./src/images/codepath.jpg'
            /> 
            <Resource 
                title='Codeacademy'
                description='Interactive platform to develop code foundations and basic syntax across numerous languages.'
                link='https://www.codecademy.com/'
                image='./src/images/codeacademy.png'
            /> 
        </div>
    )
}

export default Resources;