    import React from 'react'
    import { useState } from 'react'
    import '../styles/style.css'

    const Upload = () => {
        const [file,setFile] = useState(null);
        const [job,setJob] = useState("");
        const [resumeText,setResumeText] = useState("");
        const [uploadMessage,setUploadMessage] = useState("");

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

        async function handleUpload(){
            setUploadMessage("Reading resume...");

            const url = "http://localhost:8000/api/v1/resume/upload";

            const formData = new FormData();
            formData.append("file",file);
            formData.append("job", job);

            try{
                const response = await fetch(url,{
                    method:"POST",
                    body:formData
                })  

                const data = await response.json();

                if(response.ok){
                    setResumeText(data.text)
                }
                else{
                    setUploadMessage("something went wrong");
                }
            }
            catch(error){
                setUploadMessage("please ensure backend server is running");
            }
        }
        let textBox = null;
        if(resumeText){
            setUploadMessage("")
            textBox = <pre className='resume-text'>{resumeText}</pre>
        }
    return (
        <div className='upload-container'>
        <h1>Upload Your Resume</h1>
        <input type='file' accept='.pdf' onChange={FileChange}/>
        <p>{message}</p>
        {dropdown}
        <p>Job Chosen : {job}</p>
        <button disabled={!file || !job} onClick={handleUpload}>Analyse Resume</button>
        <p>{uploadMessage}</p>
        {textBox}
        </div>
    )
    }

    export default Upload
