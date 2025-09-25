const SCHEMA = [
      { field: "name", label: "Name", type: "string" },
      { field: "age", label: "Age", type: "number" },
      { field: "country", label: "Country", type: "enum", options: ["India", "USA", "UK"] },
      { field: "joined", label: "Joined", type: "date" },
      { field: "active", label: "Active", type: "boolean" },
    ];

    const OPERATORS = {
      string: ["=", "!=", "contains"],
      number: ["=", "!=", ">", "<", "between"],
      enum: ["=", "!=", "in"],
      date: ["=", ">=", "<=", "between"],
      boolean: ["="]
    };

    const uid = () => Math.random().toString(36).slice(2, 9);

    const defaultRule = () => ({ id: uid(), field: "name", op: "=", value: "" });
    const defaultGroup = () => ({ id: uid(), combinator: "AND", children: [defaultRule()] });

    let root = defaultGroup();

    function getFieldDef(field) {
      return SCHEMA.find(f => f.field === field) || SCHEMA[0];
    }

    function toSql(node) {
      if (node.children) {
        return `( ${node.children.map(toSql).filter(Boolean).join(" " + node.combinator + " ")} )`;
      } else {
        const field = getFieldDef(node.field);
        const f = `\"${field.field}\"`;
        const v = node.value;
        switch (field.type) {
          case "number":
            if (node.op === "between" && Array.isArray(v)) return `${f} BETWEEN ${v[0]} AND ${v[1]}`;
            return `${f} ${node.op} ${v}`;
          case "boolean":
            return `${f} = ${v ? 1 : 0}`;
          case "date":
            if (node.op === "between" && Array.isArray(v)) return `${f} BETWEEN '${v[0]}' AND '${v[1]}'`;
            return `${f} ${node.op} '${v}'`;
          case "string":
          case "enum":
            if (node.op === "contains") return `${f} LIKE '%${v}%'`;
            return `${f} ${node.op} '${v}'`;
        }
      }
    }

    function renderRule(rule, parent) {
      const div = document.createElement("div");
      div.className = "rule";

      const fieldSel = document.createElement("select");
      SCHEMA.forEach(f => {
        const opt = document.createElement("option");
        opt.value = f.field; opt.textContent = f.label;
        if (f.field === rule.field) opt.selected = true;
        fieldSel.appendChild(opt);
      });
      fieldSel.onchange = () => { rule.field = fieldSel.value; rule.op = OPERATORS[getFieldDef(rule.field).type][0]; update(); };
      div.appendChild(fieldSel);

      const opSel = document.createElement("select");
      const ops = OPERATORS[getFieldDef(rule.field).type];
      ops.forEach(o => {
        const opt = document.createElement("option");
        opt.value = o; opt.textContent = o;
        if (o === rule.op) opt.selected = true;
        opSel.appendChild(opt);
      });
      opSel.onchange = () => { rule.op = opSel.value; update(); };
      div.appendChild(opSel);

      const valInput = document.createElement("input");
      valInput.value = rule.value;
      valInput.oninput = () => { rule.value = valInput.value; update(); };
      div.appendChild(valInput);

      const del = document.createElement("button");
      del.textContent = "✕";
      del.onclick = () => { parent.children = parent.children.filter(c => c.id !== rule.id); update(); };
      div.appendChild(del);

      return div;
    }

    function renderGroup(group, parent) {
      const div = document.createElement("div");
      div.className = "group";

      const comb = document.createElement("select");
      ["AND", "OR"].forEach(c => {
        const opt = document.createElement("option");
        opt.value = c; opt.textContent = c;
        if (group.combinator === c) opt.selected = true;
        comb.appendChild(opt);
      });
      comb.onchange = () => { group.combinator = comb.value; update(); };
      div.appendChild(comb);

      group.children.forEach(child => {
        div.appendChild(child.children ? renderGroup(child, group) : renderRule(child, group));
      });

      const actions = document.createElement("div");
      actions.className = "actions";
      const addRuleBtn = document.createElement("button");
      addRuleBtn.textContent = "+ Rule";
      addRuleBtn.onclick = () => { group.children.push(defaultRule()); update(); };
      actions.appendChild(addRuleBtn);
      const addGroupBtn = document.createElement("button");
      addGroupBtn.textContent = "+ Group";
      addGroupBtn.onclick = () => { group.children.push(defaultGroup()); update(); };
      actions.appendChild(addGroupBtn);
      if (parent) {
        const del = document.createElement("button");
        del.textContent = "✕ Group";
        del.onclick = () => { parent.children = parent.children.filter(c => c.id !== group.id); update(); };
        actions.appendChild(del);
      }
      div.appendChild(actions);

      return div;
    }

    function update() {
      const builder = document.getElementById("builder");
      builder.innerHTML = "";
      builder.appendChild(renderGroup(root, null));

      document.getElementById("json").textContent = JSON.stringify(root, null, 2);
      document.getElementById("sql").textContent = toSql(root);
    }

    update();

