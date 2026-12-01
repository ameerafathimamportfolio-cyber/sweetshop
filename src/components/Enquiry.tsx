import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';

interface EnquiryFormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const emptyForm: EnquiryFormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

function Enquiry() {
  const [form, setForm] = useState<EnquiryFormState>(emptyForm);
  const [save, setSave] = useState(false);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bsi_enquiry_profile') || 'null') as
        | { name?: string; email?: string }
        | null;

      if (saved) {
        setForm((current) => ({ ...current, name: saved.name || '', email: saved.email || '' }));
        setSave(true);
      }
    } catch {
      setStatus('');
    }
  }, []);

  const handleChange =
    (field: keyof EnquiryFormState) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || 'Unable to submit your enquiry right now.');
      }

      if (save) {
        localStorage.setItem(
          'bsi_enquiry_profile',
          JSON.stringify({ name: form.name.trim(), email: form.email.trim() }),
        );
      } else {
        localStorage.removeItem('bsi_enquiry_profile');
      }

      setStatus(payload.message || 'Thank you! Your enquiry has been received. Our team will contact you shortly.');
      setForm((current) => ({ ...current, phone: '', message: '' }));
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to submit your enquiry right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="enquiry-section" id="enquiry">
      <div className="enquiry-card">
        <div className="enquiry-left" data-reveal>
          <h2 className="enquiry-heading">It's your legacy, start living it.</h2>
          <p className="enquiry-copy">
            A touch of goodness is added to each bite as we are preparing our special sweets with abundant love.
          </p>
        </div>
        <form className="enquiry-form" id="enquiryForm" onSubmit={handleSubmit} data-reveal>
          <div className="enquiry-row-2">
            <input
              type="text"
              id="inqName"
              className="enquiry-input"
              placeholder="Enter Your Name"
              value={form.name}
              onChange={handleChange('name')}
              required
            />
            <input
              type="email"
              id="inqEmail"
              className="enquiry-input"
              placeholder="Enter Your Email"
              value={form.email}
              onChange={handleChange('email')}
              required
            />
          </div>
          <input
            type="tel"
            id="inqPhone"
            className="enquiry-input"
            placeholder="Enter Your Phone"
            value={form.phone}
            onChange={handleChange('phone')}
            required
          />
          <textarea
            id="inqMessage"
            className="enquiry-textarea"
            placeholder="Write Message..."
            value={form.message}
            onChange={handleChange('message')}
            required
          ></textarea>
          <label className="enquiry-checkbox-row">
            <input type="checkbox" id="inqSave" checked={save} onChange={(event) => setSave(event.target.checked)} />
            <span>Save my name, email, and website in this browser for the next time I comment.</span>
          </label>
          <div className="enquiry-actions">
            <button type="submit" className="btn-gradient btn-enquire" disabled={submitting}>
              ENQUIRE NOW
            </button>
            <span className="enquiry-status" id="enquiryStatus" role="status" aria-live="polite">
              {status}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Enquiry;
