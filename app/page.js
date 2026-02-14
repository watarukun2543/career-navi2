'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [cases, setCases] = useState([]);
  const [formData, setFormData] = useState({
    companyName: '',
    employeeName: '',
    conversionDate: '',
    beforeSalary: '',
    afterSalary: ''
  });

  // LocalStorageからデータを読み込み
  useEffect(() => {
    const saved = localStorage.getItem('subsidyCases');
    if (saved) {
      setCases(JSON.parse(saved));
    }
  }, []);

  // LocalStorageにデータを保存
  useEffect(() => {
    if (cases.length > 0) {
      localStorage.setItem('subsidyCases', JSON.stringify(cases));
    }
  }, [cases]);

  // 6か月後の日付を計算
  const addMonths = (date, months) => {
    const result = new Date(date);
    result.setMonth(result.getMonth() + months);
    return result;
  };

  // 日付をYYYY-MM-DD形式に変換
  const formatDate = (date) => {
    return date.toISOString().split('T')[0];
  };

  // 賃金上昇率を計算
  const calculateIncrease = (before, after) => {
    if (!before || !after || before === 0) return 0;
    return ((after - before) / before * 100).toFixed(2);
  };

  // ステータス判定
  const getStatus = (increaseRate) => {
    return parseFloat(increaseRate) >= 3 ? 'OK' : '要確認';
  };

  // フォーム送信処理
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const conversionDate = new Date(formData.conversionDate);
    const sixMonthDate = addMonths(conversionDate, 6);
    const deadlineDate = addMonths(sixMonthDate, 2);
    const increaseRate = calculateIncrease(
      parseFloat(formData.beforeSalary),
      parseFloat(formData.afterSalary)
    );

    const newCase = {
      id: Date.now(),
      companyName: formData.companyName,
      employeeName: formData.employeeName,
      conversionDate: formData.conversionDate,
      beforeSalary: parseFloat(formData.beforeSalary),
      afterSalary: parseFloat(formData.afterSalary),
      sixMonthDate: formatDate(sixMonthDate),
      deadlineDate: formatDate(deadlineDate),
      increaseRate: increaseRate,
      status: getStatus(increaseRate)
    };

    setCases([...cases, newCase]);
    
    // フォームをリセット
    setFormData({
      companyName: '',
      employeeName: '',
      conversionDate: '',
      beforeSalary: '',
      afterSalary: ''
    });
  };

  // 案件削除
  const deleteCase = (id) => {
    setCases(cases.filter(c => c.id !== id));
    if (cases.length === 1) {
      localStorage.removeItem('subsidyCases');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      padding: '40px 20px',
      fontFamily: '"Noto Sans JP", sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* ヘッダー */}
        <div style={{
          textAlign: 'center',
          marginBottom: '50px',
          animation: 'fadeIn 0.8s ease-out'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            color: '#00d4ff',
            marginBottom: '10px',
            fontWeight: '700',
            textShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
            letterSpacing: '2px'
          }}>
            キャリアアップ助成金管理
          </h1>
          <p style={{
            color: '#a8dadc',
            fontSize: '0.95rem',
            letterSpacing: '1px'
          }}>
            正社員転換コース
          </p>
        </div>

        {/* 登録フォーム */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '16px',
          padding: '35px',
          marginBottom: '40px',
          border: '1px solid rgba(0, 212, 255, 0.1)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          animation: 'slideUp 0.6s ease-out'
        }}>
          <h2 style={{
            fontSize: '1.4rem',
            color: '#00d4ff',
            marginBottom: '25px',
            fontWeight: '600'
          }}>
            新規案件登録
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
              marginBottom: '25px'
            }}>
              <div>
                <label style={{
                  display: 'block',
                  color: '#e0e0e0',
                  marginBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  会社名
                </label>
                <input
                  type="text"
                  required
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d4ff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  color: '#e0e0e0',
                  marginBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  対象者名
                </label>
                <input
                  type="text"
                  required
                  value={formData.employeeName}
                  onChange={(e) => setFormData({...formData, employeeName: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d4ff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  color: '#e0e0e0',
                  marginBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  転換日
                </label>
                <input
                  type="date"
                  required
                  value={formData.conversionDate}
                  onChange={(e) => setFormData({...formData, conversionDate: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none',
                    colorScheme: 'dark'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d4ff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  color: '#e0e0e0',
                  marginBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  転換前基本給（円）
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="1000"
                  value={formData.beforeSalary}
                  onChange={(e) => setFormData({...formData, beforeSalary: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d4ff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{
                  display: 'block',
                  color: '#e0e0e0',
                  marginBottom: '8px',
                  fontSize: '0.9rem',
                  fontWeight: '500'
                }}>
                  転換後基本給（円）
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="1000"
                  value={formData.afterSalary}
                  onChange={(e) => setFormData({...formData, afterSalary: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 212, 255, 0.2)',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#fff',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    outline: 'none'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#00d4ff';
                    e.target.style.boxShadow = '0 0 0 3px rgba(0, 212, 255, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(0, 212, 255, 0.2)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #00d4ff 0%, #0099cc 100%)',
                color: '#fff',
                fontSize: '1.05rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 212, 255, 0.3)',
                letterSpacing: '1px'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(0, 212, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(0, 212, 255, 0.3)';
              }}
            >
              登録する
            </button>
          </form>
        </div>

        {/* 案件一覧テーブル */}
        {cases.length > 0 && (
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: '16px',
            padding: '35px',
            border: '1px solid rgba(0, 212, 255, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            animation: 'slideUp 0.6s ease-out 0.2s both'
          }}>
            <h2 style={{
              fontSize: '1.4rem',
              color: '#00d4ff',
              marginBottom: '25px',
              fontWeight: '600'
            }}>
              案件一覧（{cases.length}件）
            </h2>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '0.9rem'
              }}>
                <thead>
                  <tr style={{
                    borderBottom: '2px solid rgba(0, 212, 255, 0.3)'
                  }}>
                    <th style={tableHeaderStyle}>会社名</th>
                    <th style={tableHeaderStyle}>対象者名</th>
                    <th style={tableHeaderStyle}>転換日</th>
                    <th style={tableHeaderStyle}>転換前給与</th>
                    <th style={tableHeaderStyle}>転換後給与</th>
                    <th style={tableHeaderStyle}>上昇率</th>
                    <th style={tableHeaderStyle}>6か月到達日</th>
                    <th style={tableHeaderStyle}>申請期限</th>
                    <th style={tableHeaderStyle}>ステータス</th>
                    <th style={tableHeaderStyle}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {cases.map((caseItem, index) => (
                    <tr
                      key={caseItem.id}
                      style={{
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                        animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`
                      }}
                    >
                      <td style={tableCellStyle}>{caseItem.companyName}</td>
                      <td style={tableCellStyle}>{caseItem.employeeName}</td>
                      <td style={tableCellStyle}>{caseItem.conversionDate}</td>
                      <td style={tableCellStyle}>¥{caseItem.beforeSalary.toLocaleString()}</td>
                      <td style={tableCellStyle}>¥{caseItem.afterSalary.toLocaleString()}</td>
                      <td style={tableCellStyle}>
                        <span style={{
                          color: parseFloat(caseItem.increaseRate) >= 3 ? '#4ade80' : '#fb923c',
                          fontWeight: '600'
                        }}>
                          {caseItem.increaseRate}%
                        </span>
                      </td>
                      <td style={tableCellStyle}>{caseItem.sixMonthDate}</td>
                      <td style={tableCellStyle}>{caseItem.deadlineDate}</td>
                      <td style={tableCellStyle}>
                        <span style={{
                          padding: '4px 12px',
                          borderRadius: '12px',
                          fontSize: '0.85rem',
                          fontWeight: '600',
                          background: caseItem.status === 'OK' 
                            ? 'rgba(74, 222, 128, 0.2)' 
                            : 'rgba(251, 146, 60, 0.2)',
                          color: caseItem.status === 'OK' ? '#4ade80' : '#fb923c',
                          border: `1px solid ${caseItem.status === 'OK' ? '#4ade80' : '#fb923c'}`
                        }}>
                          {caseItem.status}
                        </span>
                      </td>
                      <td style={tableCellStyle}>
                        <button
                          onClick={() => deleteCase(caseItem.id)}
                          style={{
                            padding: '6px 14px',
                            borderRadius: '6px',
                            border: 'none',
                            background: 'rgba(239, 68, 68, 0.2)',
                            color: '#ef4444',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            fontWeight: '500'
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.background = 'rgba(239, 68, 68, 0.3)';
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.background = 'rgba(239, 68, 68, 0.2)';
                          }}
                        >
                          削除
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {cases.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            color: '#a8dadc',
            fontSize: '1rem'
          }}>
            登録された案件はまだありません
          </div>
        )}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap');
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        * {
          box-sizing: border-box;
        }
      `}</style>
    </div>
  );
}

const tableHeaderStyle = {
  padding: '15px 12px',
  textAlign: 'left',
  color: '#00d4ff',
  fontWeight: '600',
  fontSize: '0.85rem',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

const tableCellStyle = {
  padding: '15px 12px',
  color: '#e0e0e0',
  whiteSpace: 'nowrap'
};
