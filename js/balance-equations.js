// 高中无机化学方程式配平题库
const balanceEquations = {
    // 类型1：基础复分解配平
    basic: {
        name: "基础复分解配平",
        questions: [
            {
                id: 1,
                reactants: ["HCl", "NaOH"],
                products: ["NaCl", "H2O"],
                correctCoefficients: [1, 1, 1, 1],
                explanation: "这是一个酸碱中和反应，属于复分解反应。配平时根据原子守恒，左右两边的原子种类和数目相等即可。\n配平步骤：\n1. 观察反应物和生成物，发现各元素的原子数目已经相等\n2. 因此各物质的计量数均为1"
            },
            {
                id: 2,
                reactants: ["H2SO4", "NaOH"],
                products: ["Na2SO4", "H2O"],
                correctCoefficients: [1, 2, 1, 2],
                explanation: "这是一个酸碱中和反应，硫酸是二元酸，需要2个氢氧化钠中和。\n配平步骤：\n1. 先配平钠原子：右侧有2个Na，左侧需要2个NaOH\n2. 再配平氢原子：左侧有2(来自H2SO4) + 2(来自2NaOH) = 4个H，右侧需要2个H2O\n3. 检查其他原子：S和O的数目均相等"
            },
            {
                id: 3,
                reactants: ["CaCO3", "HCl"],
                products: ["CaCl2", "CO2", "H2O"],
                correctCoefficients: [1, 2, 1, 1, 1],
                explanation: "这是一个碳酸盐与酸的反应，生成二氧化碳和水。\n配平步骤：\n1. 先配平钙原子：左右各1个，无需调整\n2. 再配平氯原子：右侧有2个Cl，左侧需要2个HCl\n3. 检查其他原子：C、O、H的数目均相等"
            },
            {
                id: 4,
                reactants: ["AgNO3", "NaCl"],
                products: ["AgCl", "NaNO3"],
                correctCoefficients: [1, 1, 1, 1],
                explanation: "这是一个沉淀反应，生成氯化银沉淀。\n配平步骤：\n1. 观察反应物和生成物，发现各元素的原子数目已经相等\n2. 因此各物质的计量数均为1"
            },
            {
                id: 5,
                reactants: ["BaCl2", "Na2SO4"],
                products: ["BaSO4", "NaCl"],
                correctCoefficients: [1, 1, 1, 2],
                explanation: "这是一个沉淀反应，生成硫酸钡沉淀。\n配平步骤：\n1. 先配平钡原子：左右各1个，无需调整\n2. 再配平硫酸根：左右各1个，无需调整\n3. 最后配平钠和氯原子：右侧需要2个NaCl"
            },
            {
                id: 6,
                reactants: ["CuSO4", "NaOH"],
                products: ["Cu(OH)2", "Na2SO4"],
                correctCoefficients: [1, 2, 1, 1],
                explanation: "这是一个沉淀反应，生成氢氧化铜沉淀。\n配平步骤：\n1. 先配平铜原子：左右各1个，无需调整\n2. 再配平硫酸根：左右各1个，无需调整\n3. 最后配平钠和氢氧根：右侧有2个OH-，左侧需要2个NaOH"
            },
            {
                id: 7,
                reactants: ["FeCl3", "NaOH"],
                products: ["Fe(OH)3", "NaCl"],
                correctCoefficients: [1, 3, 1, 3],
                explanation: "这是一个沉淀反应，生成氢氧化铁沉淀。\n配平步骤：\n1. 先配平铁原子：左右各1个，无需调整\n2. 再配平氢氧根：右侧有3个OH-，左侧需要3个NaOH\n3. 最后配平氯原子：左侧有3个Cl，右侧需要3个NaCl"
            },
            {
                id: 8,
                reactants: ["Na2CO3", "HCl"],
                products: ["NaCl", "CO2", "H2O"],
                correctCoefficients: [1, 2, 2, 1, 1],
                explanation: "这是一个碳酸盐与酸的反应，生成二氧化碳和水。\n配平步骤：\n1. 先配平钠原子：左侧有2个Na，右侧需要2个NaCl\n2. 再配平氯原子：右侧有2个Cl，左侧需要2个HCl\n3. 检查其他原子：C、O、H的数目均相等"
            }
        ]
    },
    
    // 类型2：氧化还原配平
    redox: {
        name: "氧化还原配平",
        questions: [
            {
                id: 9,
                reactants: ["Fe", "HCl"],
                products: ["FeCl2", "H2"],
                correctCoefficients: [1, 2, 1, 1],
                explanation: "这是一个氧化还原反应，铁被氧化为亚铁离子，氢离子被还原为氢气。\n配平步骤：\n1. 标出化合价变化：Fe(0) → Fe(+2)，失去2e-；H(+1) → H(0)，得到1e-×2=2e-\n2. 最小公倍数为2，因此Fe的计量数为1，HCl的计量数为2\n3. 配平其他原子：FeCl2为1，H2为1"
            },
            {
                id: 10,
                reactants: ["Zn", "H2SO4"],
                products: ["ZnSO4", "H2"],
                correctCoefficients: [1, 1, 1, 1],
                explanation: "这是一个氧化还原反应，锌被氧化为锌离子，氢离子被还原为氢气。\n配平步骤：\n1. 标出化合价变化：Zn(0) → Zn(+2)，失去2e-；H(+1) → H(0)，得到1e-×2=2e-\n2. 最小公倍数为2，因此Zn和H2SO4的计量数均为1\n3. 配平其他原子：ZnSO4和H2的计量数均为1"
            },
            {
                id: 11,
                reactants: ["Cu", "HNO3"],
                products: ["Cu(NO3)2", "NO", "H2O"],
                correctCoefficients: [3, 8, 3, 2, 4],
                explanation: "这是一个氧化还原反应，铜被氧化为铜离子，硝酸中的氮被还原为一氧化氮。\n配平步骤：\n1. 标出化合价变化：Cu(0) → Cu(+2)，失去2e-×3=6e-；N(+5) → N(+2)，得到3e-×2=6e-\n2. 最小公倍数为6，因此Cu的计量数为3，NO的计量数为2\n3. 配平硝酸铜：3Cu需要3Cu(NO3)2\n4. 配平硝酸：3Cu(NO3)2中有6个NO3-未参与氧化还原，加上2个参与氧化还原的NO3-，共需要8个HNO3\n5. 配平氢和氧：8个HNO3中有8个H，生成4个H2O"
            },
            {
                id: 12,
                reactants: ["MnO2", "HCl"],
                products: ["MnCl2", "Cl2", "H2O"],
                correctCoefficients: [1, 4, 1, 1, 2],
                explanation: "这是一个氧化还原反应，二氧化锰中的锰被还原为锰离子，氯离子被氧化为氯气。\n配平步骤：\n1. 标出化合价变化：Mn(+4) → Mn(+2)，得到2e-；Cl(-1) → Cl(0)，失去1e-×2=2e-\n2. 最小公倍数为2，因此MnO2的计量数为1，Cl2的计量数为1\n3. 配平氯化锰：1MnO2生成1MnCl2\n4. 配平盐酸：1MnCl2中有2个Cl-，加上1Cl2中的2个Cl-，共需要4个HCl\n5. 配平氢和氧：4个HCl中有4个H，生成2个H2O"
            },
            {
                id: 13,
                reactants: ["KMnO4", "HCl"],
                products: ["KCl", "MnCl2", "Cl2", "H2O"],
                correctCoefficients: [2, 16, 2, 2, 5, 8],
                explanation: "这是一个氧化还原反应，高锰酸钾中的锰被还原为锰离子，氯离子被氧化为氯气。\n配平步骤：\n1. 标出化合价变化：Mn(+7) → Mn(+2)，得到5e-×2=10e-；Cl(-1) → Cl(0)，失去1e-×10=10e-\n2. 最小公倍数为10，因此KMnO4的计量数为2，Cl2的计量数为5\n3. 配平氯化钾和氯化锰：2KMnO4生成2KCl和2MnCl2\n4. 配平盐酸：2KCl中有2个Cl-，2MnCl2中有4个Cl-，加上5Cl2中的10个Cl-，共需要16个HCl\n5. 配平氢和氧：16个HCl中有16个H，生成8个H2O"
            },
            {
                id: 14,
                reactants: ["Fe", "H2O"],
                products: ["Fe3O4", "H2"],
                correctCoefficients: [3, 4, 1, 4],
                explanation: "这是一个氧化还原反应，铁被氧化为四氧化三铁，水中的氢被还原为氢气。\n配平步骤：\n1. 标出化合价变化：Fe(0) → Fe(+8/3)，平均失去8/3e-×3=8e-；H(+1) → H(0)，得到1e-×8=8e-\n2. 最小公倍数为8，因此Fe的计量数为3，H2的计量数为4\n3. 配平四氧化三铁：3Fe生成1Fe3O4\n4. 配平水：4H2需要4H2O"
            },
            {
                id: 15,
                reactants: ["H2S", "SO2"],
                products: ["S", "H2O"],
                correctCoefficients: [2, 1, 3, 2],
                explanation: "这是一个氧化还原反应，硫化氢中的硫被氧化为硫单质，二氧化硫中的硫被还原为硫单质。\n配平步骤：\n1. 标出化合价变化：S(-2) → S(0)，失去2e-×2=4e-；S(+4) → S(0)，得到4e-×1=4e-\n2. 最小公倍数为4，因此H2S的计量数为2，SO2的计量数为1\n3. 配平硫：2H2S和1SO2生成3S\n4. 配平水：2H2S生成2H2O"
            },
            {
                id: 16,
                reactants: ["Cu", "O2"],
                products: ["CuO"],
                correctCoefficients: [2, 1, 2],
                explanation: "这是一个氧化还原反应，铜被氧化为氧化铜，氧气被还原。\n配平步骤：\n1. 标出化合价变化：Cu(0) → Cu(+2)，失去2e-×2=4e-；O(0) → O(-2)，得到2e-×2=4e-\n2. 最小公倍数为4，因此Cu的计量数为2，O2的计量数为1\n3. 配平氧化铜：2Cu和1O2生成2CuO"
            }
        ]
    },
    
    // 类型3：离子方程式配平
    ion: {
        name: "离子方程式配平",
        questions: [
            {
                id: 17,
                reactants: ["H+", "OH-"],
                products: ["H2O"],
                correctCoefficients: [1, 1, 1],
                explanation: "这是一个酸碱中和反应的离子方程式，氢离子和氢氧根离子反应生成水。\n配平步骤：\n1. 观察反应物和生成物，发现各元素的原子数目已经相等\n2. 因此各物质的计量数均为1"
            },
            {
                id: 18,
                reactants: ["Ca2+", "CO3^2-"],
                products: ["CaCO3"],
                correctCoefficients: [1, 1, 1],
                explanation: "这是一个沉淀反应的离子方程式，钙离子和碳酸根离子反应生成碳酸钙沉淀。\n配平步骤：\n1. 观察反应物和生成物，发现各元素的原子数目已经相等\n2. 因此各物质的计量数均为1"
            },
            {
                id: 19,
                reactants: ["Ag+", "Cl-"],
                products: ["AgCl"],
                correctCoefficients: [1, 1, 1],
                explanation: "这是一个沉淀反应的离子方程式，银离子和氯离子反应生成氯化银沉淀。\n配平步骤：\n1. 观察反应物和生成物，发现各元素的原子数目已经相等\n2. 因此各物质的计量数均为1"
            },
            {
                id: 20,
                reactants: ["Fe", "Cu2+"],
                products: ["Fe2+", "Cu"],
                correctCoefficients: [1, 1, 1, 1],
                explanation: "这是一个置换反应的离子方程式，铁被氧化为亚铁离子，铜离子被还原为铜单质。\n配平步骤：\n1. 标出化合价变化：Fe(0) → Fe(+2)，失去2e-；Cu(+2) → Cu(0)，得到2e-\n2. 最小公倍数为2，因此各物质的计量数均为1"
            },
            {
                id: 21,
                reactants: ["Zn", "H+"],
                products: ["Zn2+", "H2"],
                correctCoefficients: [1, 2, 1, 1],
                explanation: "这是一个置换反应的离子方程式，锌被氧化为锌离子，氢离子被还原为氢气。\n配平步骤：\n1. 标出化合价变化：Zn(0) → Zn(+2)，失去2e-；H(+1) → H(0)，得到1e-×2=2e-\n2. 最小公倍数为2，因此Zn的计量数为1，H+的计量数为2\n3. 配平其他物质：Zn2+的计量数为1，H2的计量数为1"
            },
            {
                id: 22,
                reactants: ["MnO4^-", "Fe2+", "H+"],
                products: ["Mn2+", "Fe3+", "H2O"],
                correctCoefficients: [1, 5, 8, 1, 5, 4],
                explanation: "这是一个氧化还原反应的离子方程式，高锰酸根离子被还原为锰离子，亚铁离子被氧化为铁离子。\n配平步骤：\n1. 标出化合价变化：Mn(+7) → Mn(+2)，得到5e-×1=5e-；Fe(+2) → Fe(+3)，失去1e-×5=5e-\n2. 最小公倍数为5，因此MnO4^-的计量数为1，Fe2+的计量数为5\n3. 配平铁离子：5Fe2+生成5Fe3+\n4. 配平氢离子和水：1MnO4^-需要8H+和4H2O（根据氧原子守恒）"
            },
            {
                id: 23,
                reactants: ["Cl2", "Br-"],
                products: ["Cl^-", "Br2"],
                correctCoefficients: [1, 2, 2, 1],
                explanation: "这是一个置换反应的离子方程式，氯气被还原为氯离子，溴离子被氧化为溴单质。\n配平步骤：\n1. 标出化合价变化：Cl(0) → Cl(-1)，得到1e-×2=2e-；Br(-1) → Br(0)，失去1e-×2=2e-\n2. 最小公倍数为2，因此Cl2的计量数为1，Br-的计量数为2\n3. 配平其他物质：Cl^-的计量数为2，Br2的计量数为1"
            },
            {
                id: 24,
                reactants: ["H2O2", "I^-", "H+"],
                products: ["H2O", "I2"],
                correctCoefficients: [1, 2, 2, 2, 1],
                explanation: "这是一个氧化还原反应的离子方程式，过氧化氢被还原为水，碘离子被氧化为碘单质。\n配平步骤：\n1. 标出化合价变化：O(-1) → O(-2)，得到1e-×2=2e-；I(-1) → I(0)，失去1e-×2=2e-\n2. 最小公倍数为2，因此H2O2的计量数为1，I^-的计量数为2\n3. 配平碘：2I^-生成1I2\n4. 配平氢离子和水：1H2O2需要2H+和2H2O"
            }
        ]
    }
};

// 全局变量，供balance-script.js使用