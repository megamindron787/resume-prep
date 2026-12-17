    import React from 'react'
    import { useState } from 'react'
    import '../styles/style.css'

    const Upload = () => {
        const [file,setFile] = useState(null);
        const [job,setJob] = useState("");

        function FileChange(e){
            const picked = e.target.files[0];

            if(picked && picked.type == "application/pdf"){
                setFile(picked);
            }
            else{
                alert("Please upload a valid PDF file.");
                setFile(null);
            }
        }
        
        function jobChange(e){
            setJob(e.target.value);
        }

        let message = "no file selected";
        if(file){ 
            message = `${file.name} is selected`;
        }

        let dropdown = null;
        if(file){
            dropdown = (
                <select  onChange={jobChange}>
                    <option value="">Select a job</option>
                    <option value="devops-engineer">DevOps Engineer</option>
                    <option value="software-engineer">Software Engineer</option>
                    <option value="data-scientist">Data Scientist</option>
                </select>
            );
        }
    return (
        <div className='upload-container'>
        <h1>Upload Your Resume</h1>
        <input type='file' accept='.pdf' onChange={FileChange}/>
        <p>{message}</p>
        {dropdown}
        <p>Job Chosen : {job}</p>
        <button disabled={!file || !job}>Analyse Resume</button>
        </div>
    )
    }

    export default Upload
