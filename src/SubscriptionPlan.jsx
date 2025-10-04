import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPlans, updateSubscription } from './utils/api';
import './css/SubscriptionPlan.css'

function SubscriptionPlan() {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        loadPlans();
    }, []);

    const loadPlans = async () => {
        try {
            const response = await getPlans();
            setPlans(response.plans);
        } catch (error) {
            console.error('Failed to load plans:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = async (planName) => {
        setUpdating(true);
        try {
            await updateSubscription(planName);
            // Update user data in session storage
            const currentUser = JSON.parse(sessionStorage.getItem('user'));
            if (currentUser) {
                currentUser.subscriptionPlan = planName;
                sessionStorage.setItem('user', JSON.stringify(currentUser));
            }
            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to update subscription:', error);
            alert('Failed to update subscription. Please try again.');
        } finally {
            setUpdating(false);
        }
    };

    return (
        <div className="plans-page">
            <h1>Select a Plan</h1>
            {loading ? (
                <p>Loading plans...</p>
            ) : (
                <div className="plans-container">
                    {plans.map((plan, idx) => (
                        <div key={idx} className="plan-card">
                            <h2>{plan.name}</h2>
                            <p>{plan.price}</p>
                            <ul>
                                {plan.features.map((f, i) => <li key={i}>{f}</li>)}
                            </ul>
                            <button 
                                onClick={() => handleSelect(plan.name)}
                                disabled={updating}
                            >
                                {updating ? 'Updating...' : `Choose ${plan.name}`}
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SubscriptionPlan;
