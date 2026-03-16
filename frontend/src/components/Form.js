import React, { useState } from 'react';

const areaTypes = ['Super Area', 'Carpet Area', 'Built-up Area'];
const cities = ['Chennai', 'Delhi', 'Hyderabad', 'Kolkata', 'Mumbai'];
const furnishings = ['Unfurnished', 'Semi-Furnished', 'Furnished'];
const tenants = ['Bachelors', 'Family', 'Bachelors/Family'];

function Form({ onPredict }) {
    const [form, setForm] = useState({
        bhk: '', size: '', bathrooms: '', area_type: areaTypes[0], city: cities[0],
        furnishing: furnishings[0], tenant: tenants[0]
    });

    const handleChange = e => setForm({...form, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });
        const data = await res.json();
        onPredict(data.prediction);
    };

    return (
        <div className="page form">
            <h2>Enter House Details</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <div className="form-group">
                        <label>BHK</label>
                        <input name="bhk" type="number" placeholder="Enter number of BHK" value={form.bhk} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Size (sqft)</label>
                        <input name="size" type="number" placeholder="Enter size in square feet" value={form.size} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Bathrooms</label>
                        <input name="bathrooms" type="number" placeholder="Enter number of bathrooms" value={form.bathrooms} onChange={handleChange} required />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Area Type</label>
                        <select name="area_type" value={form.area_type} onChange={handleChange}>
                            {areaTypes.map(a => <option key={a}>{a}</option>)}
                        </select>
                        <div className="options-hint">Super Area, Carpet Area, Built-up Area</div>
                    </div>

                    <div className="form-group">
                        <label>City</label>
                        <select name="city" value={form.city} onChange={handleChange}>
                            {cities.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <div className="options-hint">Chennai, Delhi, Hyderabad, Kolkata, Mumbai</div>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Furnishing Status</label>
                        <select name="furnishing" value={form.furnishing} onChange={handleChange}>
                            {furnishings.map(f => <option key={f}>{f}</option>)}
                        </select>
                        <div className="options-hint">Unfurnished, Semi-Furnished, Furnished</div>
                    </div>

                    <div className="form-group">
                        <label>Tenant Preferred</label>
                        <select name="tenant" value={form.tenant} onChange={handleChange}>
                            {tenants.map(t => <option key={t}>{t}</option>)}
                        </select>
                        <div className="options-hint">Bachelors, Family, Bachelors/Family</div>
                    </div>
                </div>

                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default Form;