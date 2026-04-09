<script lang="ts">
  import { patientInfo, healthRecords } from '../../../lib/data/health-data';

  let categories = $derived(() => {
    const cats = new Map<string, typeof healthRecords>();
    for (const record of healthRecords) {
      if (!cats.has(record.category)) cats.set(record.category, []);
      cats.get(record.category)!.push(record);
    }
    return cats;
  });
</script>

<div class="health-app">
  <div class="header">
    <h1>Halsa</h1>
  </div>

  <div class="patient-card">
    <div class="patient-icon">&#127973;</div>
    <div class="patient-info">
      <h2>{patientInfo.name}</h2>
      <p class="detail">{patientInfo.age} ar | Blodtyp: {patientInfo.bloodType}</p>
      <p class="detail">{patientInfo.hospital}</p>
      <p class="detail">{patientInfo.ward}</p>
      <p class="detail">Ansvarig: {patientInfo.doctor}</p>
    </div>
  </div>

  <div class="condition-banner">
    <span class="warning-icon">&#9888;&#65039;</span>
    <span class="condition-text">{patientInfo.condition}</span>
  </div>

  <div class="records">
    {#each healthRecords as record}
      <div class="record-row" class:critical={record.critical}>
        <span class="record-label">{record.label}</span>
        <span class="record-value">{record.value}</span>
        {#if record.critical}
          <span class="critical-badge">!</span>
        {/if}
      </div>
    {/each}
  </div>
</div>

<style>
  .health-app {
    height: 100%;
    overflow-y: auto;
    background: var(--app-bg);
  }

  .header {
    padding: 8px 20px 10px;
    position: sticky;
    top: 0;
    background: var(--app-bg);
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
    margin: 8px 16px;
    background: var(--card-bg);
    border-radius: 12px;
    padding: 16px;
    display: flex;
    gap: 14px;
    align-items: flex-start;
  }

  .patient-icon {
    font-size: 32px;
    width: 48px;
    height: 48px;
    background: #e8f5e9;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  h2 {
    font-size: 18px;
    font-weight: 600;
    color: #000;
    margin: 0 0 4px;
  }

  .detail {
    font-size: 13px;
    color: var(--text-secondary);
    margin: 1px 0;
  }

  .condition-banner {
    margin: 8px 16px;
    background: rgba(255, 59, 48, 0.1);
    border: 1px solid rgba(255, 59, 48, 0.3);
    border-radius: 12px;
    padding: 12px 14px;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .warning-icon {
    font-size: 18px;
    flex-shrink: 0;
  }

  .condition-text {
    font-size: 14px;
    font-weight: 600;
    color: var(--danger);
    line-height: 1.3;
  }

  .records {
    margin: 8px 16px 20px;
    background: var(--card-bg);
    border-radius: 12px;
    overflow: hidden;
  }

  .record-row {
    display: flex;
    align-items: center;
    padding: 12px 14px;
    border-bottom: 1px solid var(--separator);
    gap: 8px;
  }

  .record-row:last-child {
    border-bottom: none;
  }

  .record-label {
    font-size: 14px;
    color: var(--text-secondary);
    min-width: 100px;
    flex-shrink: 0;
  }

  .record-value {
    font-size: 14px;
    color: #000;
    flex: 1;
  }

  .record-row.critical .record-value {
    color: var(--danger);
    font-weight: 600;
  }

  .critical-badge {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--danger);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
</style>
