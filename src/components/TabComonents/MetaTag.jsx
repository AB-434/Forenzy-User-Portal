import './MetaTag.css'
import { AiOutlineInfoCircle, AiOutlineCopy } from "react-icons/ai";

function MetaTagBox() {

    const metaTag = `<meta name="lovable-site-verification" content="lovable-verify-beah9aupysi" />`;

    const handleCopy = () => {
        navigator.clipboard.writeText(metaTag)
            .then(() => {
                console("Copied to clipboard");
            })
            .catch(err => {
                console.error("Failed to copy: ", err);
            });
    };

    return (
        <div className="meta-card">
            <div className="meta-heading">
                <AiOutlineInfoCircle size={20} color="#00aaff" />
                <div>
                    <h3>Add TXT Record to DNS</h3>
                    <p>Add the following TXT record to your domain's DNS settings:</p>
                </div>
            </div>

            <div className="meta-field">
                <label>Meta Tag</label>
                <div className="meta-input-wrapper">
                    <input type="text" readOnly value={metaTag}/>
                    <AiOutlineCopy className="copy-icon" onClick={handleCopy}/>
                </div>
            </div>
        </div>
    );
}

export default MetaTagBox;
