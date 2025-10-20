import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { Camera } from 'lucide-react';

/** Clean sheet • Left labels / Right inputs • Manual bonus input */
export default function App() {
  /* ========= 可配常量 ========= */
  const logoUrl =
    'https://i.mji.rip/2025/10/20/39a05d4dca5fcd0e2fba68683c243cdc.png';
  const bgImageUrl = ''; // ← 预留：这里填你的背景图床地址（留空用纯色）
  const BRAND = {
    ink: '#0B1F3A',
    brand: '#1D5FFF',
    border: '1px solid rgba(13,71,161,.14)',
    gradient: 'linear-gradient(180deg,#EBF3FF 0%,#DCEBFF 50%,#CFE7FF 100%)',
    card: 'rgba(255,255,255,.92)',
  };

  /* ========= 表单状态（全部手动） ========= */
  const [form, setForm] = useState({
    leaderId: 'ZH04031102',
    teamSize: 9,
    turnover: 98521, // 团队流水（手动）
    rebate: 0.35, // 返点比例%（手动）
    bonus: 344.8235, // 分红工资（手动）
  });
  const SHOT_NAME = 'Telegram:@bb88ba.png';
  /* ========= 截图 ========= */
  const mainRef = useRef(null);
  const handleCapture = async () => {
    const node = mainRef.current;
    if (!node) return;
    const canvas = await html2canvas(node, {
      backgroundColor: null,
      useCORS: true,
      scale: 2,
    });
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = SHOT_NAME;
    a.click();
  };

  /* ========= 样式 ========= */
  const css = `
    html,body,#root{height:100%;margin:0}
    *{box-sizing:border-box}
    body{background:${BRAND.gradient}; color:${BRAND.ink};
      font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,"Noto Sans","PingFang SC","Microsoft YaHei",Arial,sans-serif;}

    .wrap{min-height:100vh;display:grid;place-items:center;padding:20px}
    .main {
      position: relative;
      width: fit-content; /* ✅ 自动适配内容宽度 */
      max-width: 94vw;    /* 避免太宽 */
      margin: 0 auto;
      border: ${BRAND.border};
      border-radius: 20px;
      overflow: hidden;
      background: ${BRAND.card};
    }
    
    .bg{position:absolute;inset:0;background-size:cover;background-position:center;pointer-events:none;opacity:.25;filter:saturate(1.05) contrast(1.02)}
    .content{position:relative;z-index:1;padding:22px 22px 28px}

    .header{display:grid;grid-template-columns:max-content 1fr;align-items:center;gap:16px;margin-bottom:16px}
    .logo{height:60px;width:auto;display:block;filter:drop-shadow(0 6px 14px rgba(13,71,161,.15))}
    .title{margin:0;font-size:20px;font-weight:900;color:${BRAND.brand}}

    .card{background:linear-gradient(180deg,#FFFFFF 0%, #F7FAFF 100%);border:${BRAND.border};border-radius:14px;padding:16px}
    .grid {
      display: grid;
      grid-template-columns: 170px 300px;
      gap: 10px 00px; /* ✅ 减小列间距 */
      align-items: center;
    }
    
    .label{font-weight:800;color:#2b4b7a}
    .input{
      width:100%;border:1px solid rgba(13,71,161,.18);border-radius:10px;outline:none;
      padding:12px 12px;font-weight:800;color:#0b1933;background:linear-gradient(180deg,#fff,#F3F6FF)
    }
    .input:focus{box-shadow:0 0 0 3px rgba(29,95,255,.18);border-color:#7aa6ff}

    .divider{height:1px;background:linear-gradient(90deg,rgba(0,0,0,.08),rgba(0,0,0,.02));margin:14px 0}

    /* 固定在视口右下角的截图按钮（不在主容器内，不挡视线） */
    .shot{
      position:fixed;right:20px;bottom:20px;z-index:9999;
      width:56px;height:42px;border-radius:12px;border:1px solid rgba(0,0,0,.08);
      display:grid;place-items:center;background:rgba(255,255,255,.6);backdrop-filter:blur(6px);
      box-shadow:0 6px 14px rgba(0,0,0,.12);cursor:pointer;transition:all .2s ease
    }
    .shot:hover{background:rgba(255,255,255,.8)}
    @media (max-width:720px){
      .grid{grid-template-columns:1fr;gap:6px}
    }
  `;

  return (
    <>
      <style>{css}</style>

      {/* 截图按钮：主容器外，右下角固定 */}
      <button className="shot" onClick={handleCapture} title="截图">
        <Camera size={22} color="#1D5FFF" strokeWidth={2.5} />
      </button>

      <div className="wrap">
        <div className="main" ref={mainRef}>
          {/* 背景图层：主容器内（不拦截点击） */}
          {bgImageUrl && (
            <div
              className="bg"
              style={{ backgroundImage: `url(${bgImageUrl})` }}
            />
          )}

          <div className="content">
            {/* 顶部 Logo + 标题 */}
            <div className="header">
              <img
                src={logoUrl}
                alt="Logo"
                className="logo"
                crossOrigin="anonymous"
              />
              <h1 className="title">后台管理面板</h1>
            </div>

            {/* 表格：左列标签，右列输入（全部手动） */}
            <div className="card">
              <div className="grid">
                <div className="label">团长账号</div>
                <input
                  className="input"
                  value={form.leaderId}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, leaderId: e.target.value }))
                  }
                  placeholder="请输入团长账号"
                />

                <div className="label">团队人数</div>
                <input
                  className="input"
                  type="number"
                  min={0}
                  value={form.teamSize}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, teamSize: e.target.value }))
                  }
                  placeholder="9"
                />

                <div className="label">团队流水</div>
                <input
                  className="input"
                  type="number"
                  min={0}
                  step="0.01"
                  value={form.turnover}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, turnover: e.target.value }))
                  }
                  placeholder="98521"
                />

                <div className="label">返点比例（%）</div>
                <input
                  className="input"
                  type="number"
                  step="0.01"
                  min={0}
                  value={form.rebate}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, rebate: e.target.value }))
                  }
                  placeholder="0.35"
                />

                <div className="label">分红工资</div>
                <input
                  className="input"
                  type="number"
                  step="0.000001"
                  value={form.bonus}
                  onChange={(e) =>
                    setForm((s) => ({ ...s, bonus: e.target.value }))
                  }
                  placeholder="请输入分红工资"
                />
              </div>

              <div className="divider" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


