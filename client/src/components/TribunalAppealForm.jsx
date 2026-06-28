import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { appealsApi } from '../api';
import '../App.css';

const DOCS_LIST = [
  'School Leaving Certificate',
  'Old Paper Ration Card',
  'Aadhar Card',
  'PAN Card',
  'Land Records',
  '2002 Voter List (Self)',
  '2002 Voter List (Parents)',
  'Passport',
  'Bank Passbook',
  'LIC',
  'Birth Certificate',
  'Madhyamik Marksheet/Admit',
  'HS Marksheet/Admit',
  'Residential Certificate',
  'Bansha Talika',
  'Electricity Bill'
];

const EMPTY_FORM = {
  name: '', appealId: '', dateOfAppeal: '2026-04-01',
  mobileNo: '', voterId: '', documents: []
};

const TribunalAppealForm = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [allRecords, setAllRecords] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState('form'); // 'form' | 'records'
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loadRecords = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const records = await appealsApi.getAll();
      setAllRecords(records);
    } catch (err) {
      setErrorMsg('রেকর্ড লোড করতে সমস্যা: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { loadRecords(); }, []);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleDoc = (doc) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.includes(doc)
        ? prev.documents.filter(d => d !== doc)
        : [...prev.documents, doc]
    }));
  };

  const handleSave = async () => {
    if (!formData.name || !formData.appealId || !formData.mobileNo) {
      alert('দয়া করে Name, Appeal ID এবং Mobile No. ভরুন');
      return;
    }
    setIsSaving(true);
    setErrorMsg('');
    try {
      if (editingId) {
        await appealsApi.update(editingId, formData);
        setEditingId(null);
      } else {
        await appealsApi.create(formData);
      }
      await loadRecords();
      setFormData(EMPTY_FORM);
      alert('✅ ডেটা সফলভাবে সংরক্ষিত হয়েছে!');
    } catch (err) {
      setErrorMsg('সংরক্ষণ ব্যর্থ: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (record) => {
    setFormData({
      name: record.name, appealId: record.appealId,
      dateOfAppeal: record.dateOfAppeal, mobileNo: record.mobileNo,
      voterId: record.voterId, documents: record.documents
    });
    setEditingId(record.id);
    setActiveTab('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('এই রেকর্ড মুছে ফেলতে চান?')) {
      try {
        await appealsApi.remove(id);
        await loadRecords();
      } catch (err) {
        alert('ডিলিট করতে সমস্যা: ' + err.message);
      }
    }
  };

  const handleCancel = () => {
    setFormData(EMPTY_FORM);
    setEditingId(null);
  };

  const exportToExcel = () => {
    if (allRecords.length === 0) {
      alert('কোনো ডেটা নেই!');
      return;
    }
    const data = allRecords.map(r => ({
      'Name': r.name,
      'Appeal ID': r.appealId,
      'Date of Appeal': r.dateOfAppeal,
      'Mobile No.': r.mobileNo,
      'Voter ID': r.voterId,
      'Documents': r.documents.join('; ')
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Appeal Records');
    ws['!cols'] = [{ wch: 20 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 18 }, { wch: 60 }];
    XLSX.writeFile(wb, 'Tribunal_Appeal_Records.xlsx');
    alert('✅ Excel ফাইল ডাউনলোড হয়েছে!');
  };

  return (
    <div className="app-container">
      {/* Header */}
      <div className="app-header">
        <h1>ট্রাইব্যুনাল অ্যাপিল ফর্ম</h1>
        <div className="subtitle">PARTICULARS OF THE PERSON WHOSE APPEAL IS PENDING BEFORE TRIBUNAL</div>
        <div className="counter-badge">📊 মোট রেকর্ড: {allRecords.length}</div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          ✏️ {editingId ? 'এডিট ফর্ম' : 'নতুন রেকর্ড'}
        </button>
        <button
          className={`tab-btn ${activeTab === 'records' ? 'active' : ''}`}
          onClick={() => setActiveTab('records')}
        >
          📋 রেকর্ডস ({allRecords.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'export' ? 'active' : ''}`}
          onClick={() => setActiveTab('export')}
        >
          📥 এক্সপোর্ট
        </button>
      </div>

      {/* Error Banner */}
      {errorMsg && <div className="status-error">⚠️ {errorMsg}</div>}

      {/* ===== TAB: FORM ===== */}
      {activeTab === 'form' && (
        <div className="card">
          <div className="section-title">{editingId ? '✏️ রেকর্ড এডিট করুন' : '➕ নতুন রেকর্ড যোগ করুন'}</div>

          <div className="form-group">
            <label className="form-label">Name <span className="required">*</span></label>
            <input className="form-input" type="text" name="name" value={formData.name}
              onChange={handleInput} placeholder="নাম লিখুন" />
          </div>

          <div className="form-group">
            <label className="form-label">Appeal ID <span className="required">*</span></label>
            <input className="form-input" type="text" name="appealId" value={formData.appealId}
              onChange={handleInput} placeholder="অ্যাপিল আইডি" />
          </div>

          <div className="form-group">
            <label className="form-label">Date of Appeal Filing</label>
            <input className="form-input" type="date" name="dateOfAppeal" value={formData.dateOfAppeal}
              onChange={handleInput} />
          </div>

          <div className="form-group">
            <label className="form-label">Mobile No. <span className="required">*</span></label>
            <input className="form-input" type="tel" name="mobileNo" value={formData.mobileNo}
              onChange={handleInput} placeholder="মোবাইল নম্বর" />
          </div>

          <div className="form-group">
            <label className="form-label">Voter ID Number</label>
            <input className="form-input" type="text" name="voterId" value={formData.voterId}
              onChange={handleInput} placeholder="যেমন: ABC1234567D" />
          </div>

          <div className="form-group">
            <label className="form-label">Documents in Possession</label>
            <div className="docs-grid">
              {DOCS_LIST.map(doc => (
                <label key={doc} className={`doc-item ${formData.documents.includes(doc) ? 'selected' : ''}`}>
                  <input type="checkbox" checked={formData.documents.includes(doc)}
                    onChange={() => toggleDoc(doc)} />
                  {doc}
                </label>
              ))}
            </div>
            <div className="docs-count">✅ {formData.documents.length} টি ডকুমেন্ট নির্বাচিত</div>
          </div>

          <div className="btn-row">
            <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
              {isSaving ? '⏳ সংরক্ষণ হচ্ছে...' : editingId ? '💾 আপডেট করুন' : '💾 সংরক্ষণ করুন'}
            </button>
            {editingId && (
              <button className="btn btn-secondary" onClick={handleCancel}>✕ বাতিল</button>
            )}
          </div>
        </div>
      )}

      {/* ===== TAB: RECORDS ===== */}
      {activeTab === 'records' && (
        <div style={{ padding: '0 12px' }}>
          {isLoading && <div className="status-loading">⏳ লোড হচ্ছে...</div>}
          {!isLoading && allRecords.length === 0 && (
            <div className="status-empty">কোনো রেকর্ড নেই। নতুন রেকর্ড যোগ করুন।</div>
          )}
          <div className="records-list" style={{ paddingTop: 12 }}>
            {allRecords.map((record) => (
              <div key={record.id} className="record-card">
                <div className="record-name">{record.name}</div>
                <div className="record-meta">
                  <span>🆔 {record.appealId}</span>
                  <span>📅 {record.dateOfAppeal || '—'}</span>
                  <span>📱 {record.mobileNo}</span>
                  {record.voterId && <span>🗳️ {record.voterId}</span>}
                </div>
                {record.documents.length > 0 && (
                  <div className="record-docs">
                    📄 {record.documents.length} টি ডকুমেন্ট: {record.documents.join(', ')}
                  </div>
                )}
                <div className="record-actions">
                  <button className="btn btn-primary" onClick={() => handleEdit(record)}>✏️ এডিট</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(record.id)}>🗑️ ডিলিট</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== TAB: EXPORT ===== */}
      {activeTab === 'export' && (
        <div className="card">
          <div className="section-title">📥 Excel এ Export করুন</div>
          <div className="excel-section">
            <button className="btn btn-orange" onClick={exportToExcel}>
              📊 Excel Download করুন
            </button>
            <p>সব {allRecords.length} টি রেকর্ড .xlsx ফাইলে ডাউনলোড করুন</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TribunalAppealForm;
