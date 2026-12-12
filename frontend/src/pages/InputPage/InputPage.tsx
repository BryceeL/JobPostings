import { useState} from 'react';
import { useNavigate } from 'react-router-dom';

import Feed from '../../components/Feed/Feed';
import WebElementInput from '../../components/WebElementInput/WebElementInput';

import "./InputPage.css"

function InputPage() {
    
    const webElementData: Record<string, Record<string, string>> = {
        "webDomain": {title: "Web Domain", placeHolderText:'https://www.edjoin.org'},
        "jobContainerName": {title: "Job Container Name", placeHolderText:'.job-contain'},
        "jobTitleName": {title: "Job Title Name", placeHolderText: '.card-job-title'},
        "institutionTitleContainerName": {title:"Institution Title Container Name", placeHolderText: '.bioBox'},
        "institutionTitleElementName": {title:"Institution Title Element Name", placeHolderText: 'h1'},
        "pagination": {title:"Pagination", placeHolderText: '.pagination'}
    }
    const navigate = useNavigate()
    const [activeFeed, setActiveFeed] = useState<number>(1)
    localStorage.setItem("active", "false")

    function importScrapeProfile(file: File) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const text = e.target?.result as string
                const data: Record<string, string> = JSON.parse(text)

                Object.entries(data).forEach(([key, value]) => {
                    localStorage.setItem(key, value)
                })
                navigate(0)
            } catch (err) {
                alert("This is an invalid json file. Please provide one that has been exported by this application.")
                console.error("Invalid JSON file", err)
            }
        }
        reader.readAsText(file)
    }

    
    function exportScrapeProfile() {
        const data: Record<string, string> = {}
        const input = window.prompt("Name your exported scrape profile:");
        if (input != null) {
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i)
                if (!key || key == "active") continue

                const value = localStorage.getItem(key)
                if (value !== null) {
                data[key] = value
                }
            }

            const json = JSON.stringify(data, null, 2);
            const blob = new Blob([json], { type: "application/json"})
            const url = URL.createObjectURL(blob)

            const a = document.createElement("a")
            a.href = url
            if (input == "") {
                a.download = "scrape-profile.json"
            } else {
                a.download = input+".json"
            }
            a.click()
            URL.revokeObjectURL(url)
            }
        
    }

    return (
        <div className='input-page'> 
            <div className="buttons-container">
                <button 
                    className='result-button' 
                    onClick={() => setActiveFeed(1)}
                >Institutions</button>
                <button 
                    className='result-button' 
                    onClick={() => setActiveFeed(2)}
                >Keywords</button>
                <button 
                    className='result-button' 
                    onClick={() => setActiveFeed(3)}
                >Blacklist</button>
                <button 
                    className='result-button' 
                    onClick={() => setActiveFeed(4)}
                >Web Elements</button>
            </div> 
            <div className="inputs-container">
                {activeFeed == 1 && 
                (
                    <Feed
                        keyName={"districts"}
                        placeHolderText={`Input an institution's name`}
                    ></Feed>
                )}
                {activeFeed == 2 && 
                (
                    <Feed
                        keyName={"keywords"}
                        placeHolderText={`Input a keyword`}
                    ></Feed>
                )}
                {activeFeed == 3 && 
                (
                    <Feed
                        keyName={"blackwords"}
                        placeHolderText={`Input a blacklist keyword`}
                    ></Feed>
                )}
                {activeFeed == 4 && 
                (
                    <div className='web-inputs-container'>
                        <div className='scroll'>
                            {
                                Object.entries(webElementData).map(([key, value]) => (
                                    <WebElementInput
                                        keyName={key}
                                        title={value.title}
                                        placeHolderText={value.placeHolderText}
                                    ></WebElementInput>
                                ))
                            }
                        </div>
                    </div>
                )}

                
            </div>

            <button className='result-button' onClick={() => navigate("/results")}>Scrape Jobs Posts</button>     
            <div className="jsonfile-container">
                <button 
                    onClick={exportScrapeProfile}
                >Export Scraping Data</button>
                <input
                    type="file"
                    accept=".txt,.json"
                    onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) importScrapeProfile(file);
                    }}
                ></input>
            </div>

            
        </div>
    )
}

export default InputPage;