
import { Product, CaseItem, NewsItem } from '../types';

export const contentData = {
  zh: {
    products: [
      {
        id: '18',
        name: '不锈钢真空蝶阀',
        category: '特种阀门',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/e6356bea65e45894391e6fe3f1fd6de4.png?w=600',
        description: '专为真空系统设计，采用高等级不锈钢材质，确保在低压环境下具有卓越的密封性能和极低的泄漏率。',
        specs: ['密封形式: 软密封/硬密封', '材质: 304/316L不锈钢', '连接方式: 法兰/对夹']
      },
      {
        id: '17',
        name: '不锈钢散热器蝶阀',
        category: '蝶阀',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/9e99ff6cfb3879acd9b5a79cb21c86ed.png?w=600',
        description: '适用于工业散热系统，具备良好的耐腐蚀性和热稳定性，结构紧凑，安装空间小。',
        specs: ['公称通径: DN50-DN300', '工作温度: ≤200℃', '阀体材质: 不锈钢']
      },
      {
        id: '16',
        name: '美标蝶阀 D343H-150LB',
        category: '美标阀门',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/28f279ab20c26e66d034900881491939.png?w=600',
        description: '遵循ANSI/API标准设计，三偏心金属硬密封结构，适用于石油、化工等高压工况。',
        specs: ['设计标准: API 609', '压力等级: 150LB - 600LB', '密封面: 司太立硬质合金']
      },
      {
        id: '15',
        name: '凸耳蝶阀 LTD373H-150LB',
        category: '蝶阀',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/11cc2c0730ebb3a229fc16579771a474.png?w=600',
        description: '凸耳式连接设计，方便管道单侧拆卸与维护，多层次硬密封结构确保零泄漏。',
        specs: ['连接标准: ASME B16.5', '操作方式: 蜗轮传动', '适用介质: 水、蒸汽、油品']
      },
      {
        id: '12',
        name: '三偏心硬密封法兰蝶阀 D343H-16C',
        category: '蝶阀',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/fbf5cde32dcb37038ebd8ecdcf2e4a61.png?w=600',
        description: '旗舰级硬密封蝶阀，采用三偏心原理消除摩擦，广泛应用于冶金及电力高温管路。',
        specs: ['公称压力: 1.6MPa', '阀体材质: WCB碳钢', '密封等级: ANSI Class VI']
      },
      {
        id: '10',
        name: '电动伸缩蝶阀 SD943H-16C',
        category: '电动/气动',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/5d02d6fd8ae42e863edc9c0bdb2bfda4.png?w=600',
        description: '配备高性能电动执行机构，自带伸缩补偿功能，解决管道热胀冷缩引起的应力问题。',
        specs: ['电源电压: AC380V/220V', '保护等级: IP67/IP68', '功能: 在线自动调节/开关']
      }
    ] as Product[],
    cases: [
      {
        id: '1',
        title: '法兰式通风型蝶阀 - 案例',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/e9ce3cea4242335b33fb92aff5a2011e.png',
        summary: '浙江光大阀门制造有限公司从事阀门的研发、制造、销售与服务。创建于1992年...',
        date: '2025-02-28'
      },
      {
        id: '2',
        title: '伸缩蝶阀 - 案例',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/ecc010cf9660558b64a810e4417fd8e1.png',
        summary: '在大型给排水管道项目中，光大伸缩蝶阀凭借其优异的补偿性能和稳定的密封效果，赢得了业主的一致好评。',
        date: '2025-02-28'
      }
    ] as CaseItem[],
    news: [
      {
        id: '1',
        title: '信号蝶阀：带状态反馈的工业流量控制装备',
        date: '2026-01-21',
        type: 'company',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/df4a93124b5e7fc1ac35277cb68ab9d9.png',
        summary: '介绍其结构特性、信号反馈优势与生产工艺，阐述其在消防、给排水等领域的适配。'
      },
      {
        id: '2',
        title: '硬密封蝶阀：技术创新驱动升级',
        date: '2025-12-25',
        type: 'industry',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/df4a93124b5e7fc1ac35277cb68ab9d9.png',
        summary: '随着各行业向精细化方向发展，管路系统对阀门的密封性能提出了更高要求。'
      }
    ] as NewsItem[]
  },
  en: {
    products: [
      {
        id: '18',
        name: 'SS Vacuum Butterfly Valve',
        category: 'Special Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/e6356bea65e45894391e6fe3f1fd6de4.png?w=600',
        description: 'Specially designed for vacuum systems using high-grade stainless steel to ensure superior sealing performance.',
        specs: ['Seal: Soft/Hard', 'Material: 304/316L SS', 'Conn: Flange/Wafer']
      },
      {
        id: '17',
        name: 'SS Radiator Butterfly Valve',
        category: 'Butterfly Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/9e99ff6cfb3879acd9b5a79cb21c86ed.png?w=600',
        description: 'Ideal for industrial cooling systems, featuring corrosion resistance and high thermal stability.',
        specs: ['DN Range: DN50-DN300', 'Max Temp: ≤200℃', 'Body: Stainless Steel']
      },
      {
        id: '16',
        name: 'ANSI Butterfly Valve D343H',
        category: 'ANSI Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250304/28f279ab20c26e66d034900881491939.png?w=600',
        description: 'Designed following ANSI/API standards, featuring triple offset metal seal for O&G high-pressure conditions.',
        specs: ['Standard: API 609', 'Rating: 150LB - 600LB', 'Seal: Stellite Hard Alloy']
      },
      {
        id: '15',
        name: 'Lug Type Valve LTD373H',
        category: 'Butterfly Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/11cc2c0730ebb3a229fc16579771a474.png?w=600',
        description: 'Lug type design for easy downstream maintenance, featuring zero-leakage hard seal.',
        specs: ['Conn: ASME B16.5', 'Operation: Worm Gear', 'Media: Water, Oil, Gas']
      },
      {
        id: '12',
        name: 'Triple Offset Flange Valve D343H',
        category: 'Butterfly Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/fbf5cde32dcb37038ebd8ecdcf2e4a61.png?w=600',
        description: 'Flagship hard seal valve using triple offset principle to eliminate friction in high-temp metallurgy.',
        specs: ['Nominal Pressure: 1.6MPa', 'Body: WCB Carbon Steel', 'Seal: ANSI Class VI']
      },
      {
        id: '10',
        name: 'Electric Expansion Valve SD943H',
        category: 'Actuated Valves',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/5d02d6fd8ae42e863edc9c0bdb2bfda4.png?w=600',
        description: 'High-performance electric actuator with integrated expansion compensation for pipeline stress.',
        specs: ['Voltage: AC380V/220V', 'IP Rating: IP67/IP68', 'Control: Auto Regulating']
      }
    ] as Product[],
    cases: [
      {
        id: '1',
        title: 'Flanged Ventilation Valve Project',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/e9ce3cea4242335b33fb92aff5a2011e.png',
        summary: 'Guangda Valve provided R&D and manufacturing services for critical infrastructure projects since 1992...',
        date: '2025-02-28'
      },
      {
        id: '2',
        title: 'Expansion Valve - Project',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/ecc010cf9660558b64a810e4417fd8e1.png',
        summary: 'In a large water supply project, our expansion butterfly valves were praised for their compensation capabilities.',
        date: '2025-02-28'
      }
    ] as CaseItem[],
    news: [
      {
        id: '1',
        title: 'Signal Valve: Flow Control with Feedback',
        date: '2026-01-21',
        type: 'company',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/df4a93124b5e7fc1ac35277cb68ab9d9.png',
        summary: 'Introduction to structural features, signal advantages, and manufacturing for fire safety and industrial drainage.'
      },
      {
        id: '2',
        title: 'Hard Seal Valve: Innovation Drive',
        date: '2025-12-25',
        type: 'industry',
        image: 'https://img03.71360.com/w3/9oz5q0/20250228/df4a93124b5e7fc1ac35277cb68ab9d9.png',
        summary: 'As industries move toward refinement, pipeline systems demand higher sealing standards.'
      }
    ] as NewsItem[]
  }
};
