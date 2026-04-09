<script lang="ts">
  import { patientInfo, healthRecords } from '../../../lib/data/health-data';
</script>

<div class="health-app">
  <div class="header">
    <h1>Halsa</h1>
  </div>

  <div class="patient-card">
    <div class="patient-top">
      <div class="patient-avatar">
        <img src="/photos/vincent.jpg" alt="Vincent" />
      </div>
      <div class="patient-info">
        <h2>{patientInfo.name}</h2>
        <p class="detail">{patientInfo.age} ar  ·  Blodtyp {patientInfo.bloodType}</p>
      </div>
    </div>
    <div class="patient-meta">
      <div class="meta-row">
        <span class="meta-label">Sjukhus</span>
        <span class="meta-value">{patientInfo.hospital}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Avdelning</span>
        <span class="meta-value">{patientInfo.ward}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Ansvarig</span>
        <span class="meta-value">{patientInfo.doctor}</span>
      </div>
    </div>
  </div>

  <div class="alert-banner">
    <div class="alert-icon">!</div>
    <span class="alert-text">{patientInfo.condition}</span>
  </div>

  <div class="section-label">JOURNALDATA</div>
  <div class="records-card">
    {#each healthRecords as record}
      <div class="record-row" class:critical={record.critical}>
        <span class="record-label">{record.label}</span>
        <span class="record-value">{record.value}</span>
      </div>
    {/each}
  </div>
</div>

<style>
  .health-app {
    height: 100%;
    overflow-y: auto;
    background: #f2f2f7;
    padding-bottom: 24px;
  }

  .header {
    padding: 12px 20px 14px;
    position: sticky;
    top: 0;
    background: #f2f2f7;
    z-index: 10;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0;
    letter-spacing: -0.5px;
  }

  .patient-card {
    margin: 0 16px 10px;
    background: #fff;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.04);
  }

  .patient-top {
    display: flex;
    gap: 14px;
    padding: 16px;
    align-items: center;
  }

  .patient-avatar {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    background: #e8e8ed;
  }

  .patient-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  h2 {
    font-size: 18px;
    font-weight: 600;
    color: #000;
    margin: 0 0 2px;
    letter-spacing: -0.2px;
  }

  .detail {
    font-size: 14px;
    color: var(--text-secondary);
    margin: 0;
  }

  .patient-meta {
    border-top: 0.5px solid var(--separator);
  }

  .meta-row {
    display: flex;
    justify-content: space-between;
    padding: 10px 16px;
    border-bottom: 0.5px solid var(--separator);
  }

  .meta-row:last-child {
    border-bottom: none;
  }

  .meta-label {
    font-size: 14px;
    color: var(--text-secondary);
  }

  .meta-value {
    font-size: 14px;
    color: #000;
    text-align: right;
    flex: 1;
    margin-left: 16px;
  }

  .alert-banner {
    margin: 0 16px 10px;
    background: linear-gradient(135deg, rgba(255, 59, 48, 0.1) 0%, rgba(255, 59, 48, 0.06) 100%);
    border: 1px solid rgba(255, 59, 48, 0.2);
    border-radius: 14px;
    padding: 14px 16px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .alert-icon {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #ff3b30;
    color: #fff;
    font-size: 14px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .alert-text {
    font-size: 14px;
    font-weight: 600;
    color: #ff3b30;
    line-height: 1.3;
  }

  .section-label {
    font-size: 13px;
    color: var(--text-secondary);
    padding: 12px 20px 6px;
    letter-spacing: 0.5px;
    font-weight: 500;
  }

  .records-card {
    margin: 0 16px;
    background: #fff;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.04);
  }

  .record-row {
    display: flex;
    align-items: baseline;
    padding: 12px 16px;
    border-bottom: 0.5px solid var(--separator);
    gap: 12px;
  }

  .record-row:last-child {
    border-bottom: none;
  }

  .record-label {
    font-size: 15px;
    color: var(--text-secondary);
    min-width: 110px;
    flex-shrink: 0;
  }

  .record-value {
    font-size: 15px;
    color: #1c1c1e;
    flex: 1;
  }

  .record-row.critical .record-value {
    color: #ff3b30;
    font-weight: 600;
  }
</style>
