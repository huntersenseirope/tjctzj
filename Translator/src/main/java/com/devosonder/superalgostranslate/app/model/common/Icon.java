// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
package com.devosonder.superalgostranslate.app.model.common;

import com.fasterxml.jackson.annotation.JsonPropertyOrder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@JsonPropertyOrder({"name", "project"})
public class Icon {
    public String name;
    public String project;
}
