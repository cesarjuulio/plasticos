var plastics = [
            {
                number: 1,
                name: "PET",
                abbreviation: "PETE",
                fullName: "Politereftalato de Etileno",
                shortDescription: "O plástico mais reciclado do mundo.",
                description: "O PET é um dos plásticos mais comuns e amplamente reciclados. É transparente, leve, resistente e possui excelente barreira contra gases e umidade.",
                bgColor: "#e0f2fe",
                textColor: "#0369a1",
                recyclability: "high",
                polymerStructure: "O PET é um polímero de condensação formado pela reação entre ácido tereftálico e etilenoglicol. Possui estrutura linear semi-cristalina.",
                chemicalFormula: "(C₁₀H₈O₄)ₙ - Polímero de poliéster",
                productionProcess: "Produzido através de policondensação do ácido tereftálico com etilenoglicol sob alta temperatura (250-280°C) e vácuo.",
                commonUses: ["Garrafas de água", "Garrafas de refrigerante", "Embalagens de alimentos", "Fibras têxteis", "Bandejas de comida"],
                recyclingInfo: "Altamente reciclável. Pode ser reciclado múltiplas vezes sem perda significativa de propriedades.",
                recycledInto: ["Novas garrafas PET", "Fibras de poliéster", "Carpetes", "Roupas esportivas", "Embalagens"],
                environmentalImpact: "Apesar de ser reciclável, grande parte do PET acaba em oceanos e aterros. Pode levar séculos para se decompor e fragmentar em microplásticos.",
                decompositionTime: "400-450 anos"
            },
            {
                number: 2,
                name: "PEAD",
                abbreviation: "HDPE",
                fullName: "Polietileno de Alta Densidade",
                shortDescription: "Plástico resistente e versátil, usado em frascos de produtos de limpeza.",
                description: "O PEAD é um termoplástico com alta resistência química e mecânica. É opaco, rígido e resistente a impactos.",
                bgColor: "#ffedd5",
                textColor: "#c2410c",
                recyclability: "high",
                polymerStructure: "Polímero de adição com cadeias lineares pouco ramificadas, resultando em alta densidade (0.941-0.965 g/cm³) e cristalinidade.",
                chemicalFormula: "(C₂H₄)ₙ - Polietileno linear",
                productionProcess: "Produzido por polimerização catalítica (catalisadores Ziegler-Natta) do etileno sob pressão moderada (10-80 atm).",
                commonUses: ["Frascos de shampoo", "Galões de leite", "Sacolas de supermercado", "Tubulações", "Brinquedos"],
                recyclingInfo: "Facilmente reciclável e aceito na maioria dos programas de coleta seletiva. Mantém boas propriedades após múltiplos ciclos.",
                recycledInto: ["Tubos de drenagem", "Madeira plástica", "Cercas", "Mesas de piquenique", "Pisos"],
                environmentalImpact: "Derivado do petróleo, sua produção gera gases de efeito estufa. Quando não reciclado, persiste no ambiente por séculos.",
                decompositionTime: "300-450 anos"
            },
            {
                number: 3,
                name: "PVC",
                abbreviation: "V",
                fullName: "Policloreto de Vinila",
                shortDescription: "Plástico durável usado em tubulações, janelas e pisos.",
                description: "O PVC é um dos plásticos mais versáteis, podendo ser rígido ou flexível. É resistente ao fogo, durável e de baixo custo.",
                bgColor: "#f3e8ff",
                textColor: "#7e22ce",
                recyclability: "low",
                polymerStructure: "Polímero de adição com átomos de cloro alternados na cadeia carbônica. Estrutura amorfa modificável com plastificantes.",
                chemicalFormula: "(C₂H₃Cl)ₙ - Polímero clorado",
                productionProcess: "Produzido pela polimerização do monômero cloreto de vinila (VCM) através de suspensão, emulsão ou massa.",
                commonUses: ["Tubos e conexões", "Janelas e portas", "Pisos vinílicos", "Fios e cabos", "Cartões de crédito"],
                recyclingInfo: "Reciclagem difícil devido aos aditivos e ao cloro. Requer processos especializados e separação rigorosa.",
                recycledInto: ["Tubos de drenagem", "Cones de trânsito", "Tapetes", "Mangueiras de jardim"],
                environmentalImpact: "A produção e queima de PVC libera dioxinas, substâncias altamente tóxicas. O cloro presente dificulta a reciclagem.",
                decompositionTime: "Até 1000 anos"
            },
            {
                number: 4,
                name: "PEBD",
                abbreviation: "LDPE",
                fullName: "Polietileno de Baixa Densidade",
                shortDescription: "Plástico flexível usado em sacolas, filmes e embalagens.",
                description: "O PEBD é um termoplástico leve e flexível, com boa resistência química. É transparente e fácil de processar.",
                bgColor: "#dcfce7",
                textColor: "#166534",
                recyclability: "medium",
                polymerStructure: "Polímero de adição com cadeias altamente ramificadas, resultando em baixa densidade (0.910-0.940 g/cm³).",
                chemicalFormula: "(C₂H₄)ₙ - Polietileno ramificado",
                productionProcess: "Produzido por polimerização de alta pressão (1000-3000 atm) e alta temperatura (150-300°C) do etileno.",
                commonUses: ["Sacolas plásticas", "Filme stretch", "Garrafas flexíveis", "Embalagens de pão", "Sacos de lixo"],
                recyclingInfo: "Reciclável, porém menos comum que PET e PEAD. Muitos programas não aceitam filmes plásticos.",
                recycledInto: ["Sacos de lixo", "Envelopes de correspondência", "Madeira plástica", "Revestimentos"],
                environmentalImpact: "Filmes plásticos finos são problemáticos pois voam facilmente. Animais frequentemente confundem com alimento.",
                decompositionTime: "200-500 anos"
            },
            {
                number: 5,
                name: "Polipropileno",
                abbreviation: "PP",
                fullName: "Polipropileno",
                shortDescription: "Plástico resistente ao calor, usado em potes, tampas e utensílios.",
                description: "O PP é um termoplástico versátil com excelente resistência química e ao calor. É leve e durável.",
                bgColor: "#fee2e2",
                textColor: "#991b1b",
                recyclability: "medium",
                polymerStructure: "Polímero de adição do propileno com estrutura isotática predominante. A regularidade permite alta cristalinidade.",
                chemicalFormula: "(C₃H₆)ₙ - Polímero isotático",
                productionProcess: "Produzido por polimerização catalítica (Ziegler-Natta) do propileno. O controle da estereoquímica é crucial.",
                commonUses: ["Potes de margarina", "Tampas de garrafa", "Canudos", "Embalagens de micro-ondas", "Para-choques de carros"],
                recyclingInfo: "Reciclável, mas com taxa de reciclagem menor que PET e PEAD. O PP reciclado pode ter qualidade inferior.",
                recycledInto: ["Vassouras", "Caixas de bateria", "Raspadores de gelo", "Bandejas", "Sinalização"],
                environmentalImpact: "A produção requer derivados de petróleo. Demora séculos para decompor e pode liberar microplásticos.",
                decompositionTime: "20-30 anos (parcial), 400+ anos (completa)"
            },
            {
                number: 6,
                name: "Poliestireno",
                abbreviation: "PS",
                fullName: "Poliestireno",
                shortDescription: "Plástico leve usado em copos descartáveis, isopor e embalagens.",
                description: "O PS pode ser encontrado em forma rígida (copos, talheres) ou expandida (isopor). É barato e fácil de moldar.",
                bgColor: "#fce7f3",
                textColor: "#9f1239",
                recyclability: "low",
                polymerStructure: "Polímero de adição do estireno com estrutura atática amorfa. A rigidez vem dos anéis benzênicos laterais.",
                chemicalFormula: "(C₈H₈)ₙ - Polímero vinílico aromático",
                productionProcess: "Produzido por polimerização do estireno. O EPS (isopor) é criado expandindo grânulos com agentes de expansão.",
                commonUses: ["Copos descartáveis", "Isopor", "Embalagens de eletrônicos", "Talheres plásticos", "Bandejas de carne"],
                recyclingInfo: "Difícil de reciclar economicamente. O isopor ocupa muito volume e poucos centros o aceitam.",
                recycledInto: ["Molduras de quadros", "Réguas", "Bandejas de viveiros", "Isolamento térmico"],
                environmentalImpact: "O isopor é extremamente problemático: quebra em pequenos pedaços, é ingerido por animais e contamina oceanos.",
                decompositionTime: "500-1000 anos"
            },
            {
                number: 7,
                name: "Outros",
                abbreviation: "   ",
                fullName: "Outros Plásticos",
                shortDescription: "Categoria que inclui policarbonato, bioplásticos e plásticos mistos.",
                description: "Esta categoria engloba todos os plásticos que não se encaixam nas categorias 1-6.",
                bgColor: "#f3f4f6",
                textColor: "#4b5563",
                recyclability: "low",
                polymerStructure: "Variada. Inclui policarbonato, ABS, nylon, PLA e combinações diversas.",
                chemicalFormula: "Variável conforme o tipo específico",
                productionProcess: "Processos variados. Policarbonato usa fosgênio, bioplásticos podem usar fermentação.",
                commonUses: ["Mamadeiras (PC)", "CDs e DVDs", "Óculos de sol", "Embalagens multicamadas", "Peças de LEGO (ABS)"],
                recyclingInfo: "Geralmente não reciclável nos programas convencionais. Cada subtipo requer processo específico.",
                recycledInto: ["Madeira plástica", "Combustível derivado de plástico", "Materiais de construção"],
                environmentalImpact: "Alguns plásticos desta categoria são disruptores endócrinos. A maioria vai para aterros ou incineração.",
                decompositionTime: "Variável, geralmente 100-1000+ anos"
            }
        ];

        var modal = document.getElementById("plasticModal");
        var span = document.getElementsByClassName("close")[0];

        function renderPlastics() {
            var grid = document.getElementById("plasticsGrid");
            var html = "";
            
            for (var i = 0; i < plastics.length; i++) {
                var plastic = plastics[i];
                var recyclabilityClass = "recyclability-" + plastic.recyclability;
                var recyclabilityText = plastic.recyclability === "high" ? "Alta reciclabilidade" : 
                                       plastic.recyclability === "medium" ? "Reciclabilidade média" : 
                                       "Baixa reciclabilidade";
                
                html += '<div class="plastic-card" onclick="openModal(' + i + ')">';
                html += '  <div class="plastic-icon" style="background: ' + plastic.bgColor + '; color: ' + plastic.textColor + ';">';
                html += '    <div>♻️<br>' + plastic.number + '</div>';
                html += '  </div>';
                html += '  <h3>' + plastic.name + '</h3>';
                html += '  <div class="abbr">' + plastic.abbreviation + '</div>';
                html += '  <p class="description">' + plastic.shortDescription + '</p>';
                html += '  <div class="recyclability-badge ' + recyclabilityClass + '">' + recyclabilityText + '</div>';
                html += '</div>';
            }
            
            grid.innerHTML = html;
        }

        function openModal(index) {
            var plastic = plastics[index];
            
            document.getElementById("modalHeader").style.background = "linear-gradient(135deg, " + plastic.textColor + ", " + plastic.bgColor + ")";
            document.getElementById("modalIcon").innerHTML = "♻️<br><span style='font-size: 1.5rem;'>" + plastic.number + "</span>";
            document.getElementById("modalTitle").textContent = plastic.name;
            document.getElementById("modalSubtitle").textContent = plastic.abbreviation + " - " + plastic.fullName;
            
            var bodyHTML = '<p style="font-size: 1.125rem; color: #4b5563; line-height: 1.8; margin-bottom: 2rem;">' + plastic.description + '</p>';
            
            bodyHTML += '<div class="info-grid">';
            
            bodyHTML += '<div class="info-box" style="background: linear-gradient(135deg, #f5f3ff, #ede9fe); border-color: #ddd6fe;">';
            bodyHTML += '  <h4><div class="info-box-icon" style="background: #ddd6fe; color: #7c3aed;">⚛️</div> Estrutura Polimérica</h4>';
            bodyHTML += '  <p style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1rem;">' + plastic.polymerStructure + '</p>';
            bodyHTML += '  <div style="background: rgba(255,255,255,0.6); padding: 0.75rem; border-radius: 0.75rem; font-family: monospace; font-size: 0.875rem; color: #7c3aed;">' + plastic.chemicalFormula + '</div>';
            bodyHTML += '</div>';
            
            bodyHTML += '<div class="info-box" style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); border-color: #93c5fd;">';
            bodyHTML += '  <h4><div class="info-box-icon" style="background: #bfdbfe; color: #2563eb;">🏭</div> Processo de Produção</h4>';
            bodyHTML += '  <p style="color: #6b7280; font-size: 0.875rem;">' + plastic.productionProcess + '</p>';
            bodyHTML += '</div>';
            
            bodyHTML += '<div class="info-box" style="background: linear-gradient(135deg, #d1fae5, #a7f3d0); border-color: #6ee7b7;">';
            bodyHTML += '  <h4><div class="info-box-icon" style="background: #a7f3d0; color: #059669;">📦</div> Usos Comuns</h4>';
            bodyHTML += '  <div class="uses-list">';
            for (var j = 0; j < plastic.commonUses.length; j++) {
                bodyHTML += '<span class="use-tag">' + plastic.commonUses[j] + '</span>';
            }
            bodyHTML += '  </div>';
            bodyHTML += '</div>';
            
            bodyHTML += '<div class="info-box" style="background: linear-gradient(135deg, #ccfbf1, #99f6e4); border-color: #5eead4;">';
            bodyHTML += '  <h4><div class="info-box-icon" style="background: #99f6e4; color: #0f766e;">♻️</div> Reciclagem</h4>';
            bodyHTML += '  <p style="color: #6b7280; font-size: 0.875rem; margin-bottom: 1rem;">' + plastic.recyclingInfo + '</p>';
            bodyHTML += '  <div class="uses-list">';
            for (var k = 0; k < plastic.recycledInto.length; k++) {
                bodyHTML += '<span class="use-tag" style="border-color: #5eead4;">→ ' + plastic.recycledInto[k] + '</span>';
            }
            bodyHTML += '  </div>';
            bodyHTML += '</div>';
            
            bodyHTML += '</div>';
            
            bodyHTML += '<div class="info-box" style="background: linear-gradient(135deg, #fef3c7, #fde68a); border-color: #fcd34d; margin-top: 1.5rem;">';
            bodyHTML += '  <h4><div class="info-box-icon" style="background: #fde68a; color: #d97706;">🌿</div> Impacto Ambiental</h4>';
            bodyHTML += '  <p style="color: #6b7280; margin-bottom: 1rem;">' + plastic.environmentalImpact + '</p>';
            bodyHTML += '  <div style="background: rgba(255,255,255,0.6); padding: 1rem; border-radius: 0.75rem; display: flex; align-items: flex-start; gap: 0.75rem;">';
            bodyHTML += '    <span style="font-size: 1.25rem;">⚠️</span>';
            bodyHTML += '    <div>';
            bodyHTML += '      <p style="font-weight: 600; color: #111827; margin-bottom: 0.25rem;">Tempo de decomposição</p>';
            bodyHTML += '      <p style="color: #d97706; font-weight: 700;">' + plastic.decompositionTime + '</p>';
            bodyHTML += '    </div>';
            bodyHTML += '  </div>';
            bodyHTML += '</div>';
            
            document.getElementById("modalBody").innerHTML = bodyHTML;
            modal.style.display = "block";
        }

        span.onclick = function() {
            modal.style.display = "none";
        }

        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }

        renderPlastics();