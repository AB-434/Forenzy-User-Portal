import { AiOutlineInfoCircle, AiOutlineCopy } from "react-icons/ai";
import './TXTRecord.css';

function TXTRecordBox() {
    return (
        <div className="dns-card">
            <div className="dns-heading">
                <AiOutlineInfoCircle size={20} color="#00aaff" />
                <div>
                    <h3>Add TXT Record to DNS</h3>
                    <p>Add the following TXT record to your domain's DNS settings:</p>
                </div>
            </div>

            <div className="dns-field">
                <label>Record Type</label>
                <div className="dns-input-wrapper">
                    <input type="text" value="TXT" readOnly />
                    <AiOutlineCopy className="copy-icon" />
                </div>
            </div>

            <div className="dns-field">
                <label>Name/Host</label>
                <div className="dns-input-wrapper">
                    <input type="text" value="@" readOnly />
                    <AiOutlineCopy className="copy-icon" />
                </div>
            </div>

            <div className="dns-field">
                <label>Value</label>
                <div className="dns-input-wrapper">
                    <input type="text"
                        readOnly
                        value="lovable-verification=lovable-verify-o77(6jxxuj6i"
                    />
                    <AiOutlineCopy className="copy-icon" />
                </div>
            </div>
        </div>
    );
}

export default TXTRecordBox;
