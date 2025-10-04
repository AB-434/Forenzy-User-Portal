import React, { useState } from "react";
import { AiOutlineInfoCircle, AiOutlineCopy } from "react-icons/ai";
import "./HTMLVerification.css";

function HTMLVerification(props) {
    const [fileName, setFileName] = useState("No file chosen");

    function handleChange(e) {
        const f = e.target.files && e.target.files[0];
        setFileName(f ? f.name : "No file chosen");
    }

    return (
        <div className="vu-card">
            <div className="vu-heading">
                <AiOutlineInfoCircle size={20} color="#00aaff" />
                <div>
                    <h3>Upload HTML Verification File</h3>
                    <p>Download and upload the verification file to your website's root
                        directory.</p>
                </div>
            </div>


            <div className="vu-download-row">
                <button className="vu-btn vu-download" type="button">
                    Download lovable-verification.html
                </button>
                <p> Upload to: {props.domain}</p>
            </div>

            <label className="vu-confirm">
                Confirm file uploaded (optional)
                <div className="vu-file-row">
                    <input
                        id="file"
                        type="file"
                        className="vu-file-input"
                        onChange={handleChange}
                    />

                    <label htmlFor="file" className="vu-chooser">Choose File</label>

                    <span className="vu-file-name">{fileName}</span>
                </div>
            </label>

        </div>
    );
}

export default HTMLVerification;
