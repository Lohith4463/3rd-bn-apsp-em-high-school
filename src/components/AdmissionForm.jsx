import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send } from 'lucide-react';

const CLASSES = ['Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];

export default function AdmissionForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  const onSubmit = (data) => {
    console.log('Admission enquiry:', data);
    setSubmitted(true);
    reset();
  };

  return (
    <section id="admission" className="section bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Admissions</span>
          <h2 className="section-title">Apply for admission.</h2>
          <p className="section-body">
            Share the basic details below. The school office will contact you with the next steps.
          </p>
        </div>

        <div className="card form-shell">
          <form className="form-grid" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-field">
              <label htmlFor="studentName">Student Name</label>
              <input
                id="studentName"
                className={`field ${errors.studentName ? 'error' : ''}`}
                placeholder="Enter student name"
                {...register('studentName', { required: 'Student name is required', minLength: { value: 3, message: 'Use at least 3 characters' } })}
              />
              {errors.studentName && <span className="error-text">{errors.studentName.message}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="classApplying">Class Applying For</label>
              <select
                id="classApplying"
                className={`field ${errors.classApplying ? 'error' : ''}`}
                {...register('classApplying', { required: 'Please select a class' })}
              >
                <option value="">Select class</option>
                {CLASSES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              {errors.classApplying && <span className="error-text">{errors.classApplying.message}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="parentName">Parent / Guardian Name</label>
              <input
                id="parentName"
                className={`field ${errors.parentName ? 'error' : ''}`}
                placeholder="Enter parent name"
                {...register('parentName', { required: 'Parent name is required' })}
              />
              {errors.parentName && <span className="error-text">{errors.parentName.message}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                className={`field ${errors.phone ? 'error' : ''}`}
                placeholder="10-digit mobile number"
                {...register('phone', { required: 'Phone number is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit Indian mobile number' } })}
              />
              {errors.phone && <span className="error-text">{errors.phone.message}</span>}
            </div>

            <div className="form-field full">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                className="field"
                placeholder="Add any questions or admission notes"
                {...register('message')}
              />
            </div>

            <div className="form-field full">
              <button className="btn btn-primary" type="submit">
                Submit Application <Send size={18} />
              </button>
              {submitted && <div className="success-box">Application received. Our office will contact you soon.</div>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
