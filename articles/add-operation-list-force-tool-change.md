# Fusion 360 Post Processor: Add a Restart-Safe Operation List

If you add an operation list at the top of your NC file, it is easy to restart jobs at known points.  
The common approach is to write one list entry whenever the tool number changes.

That works until you start using **Manual NC -> Force Tool Change** with the **same tool**.

## The Problem

Many posts generate the operation list with logic like:

- compare current tool with previous tool
- if tool changed, add one `N` entry to the list
- increment sequence number

When **Force Tool Change** is used on the same tool, the machine may still output a restart-safe section in the posted code, but your custom list can skip it because the tool number did not change.

Result: your top-of-file operation list no longer matches all valid restart points.

## Why This Happens

A tool-change-only check is incomplete.  
In Fusion post sections, a forced tool change can exist even when `tool.number` is unchanged.

So the operation list logic must check both:

1. actual tool number change
2. section-level force tool change flag

## The Fix

Use `section.getForceToolChange()` inside your section loop.

If the tool is the same **and** force tool change is active, write another operation-list line and increment the sequence number.

## Example Implementation

```javascript
if (getProperty("writeOperations")) {
  // Operation list
  writeln("");
  writeComment("START OPERATION LIST");

  var numberOfSections = getNumberOfSections();
  var lastToolID = "";
  var startSeq = getProperty("sequenceNumberStart");

  for (var i = 0; i < numberOfSections; ++i) {
    var section = getSection(i);
    var tool = section.getTool();
    var desc = "";
    var tools = getToolTable();

    if (tools.getNumberOfTools() > 0) {
      for (var j = 0; j < tools.getNumberOfTools(); ++j) {
        var toolFromTable = tools.getTool(j);
        if (tool.number == toolFromTable.number) {
          desc =
            "T0" +
            toolFormat.format(toolFromTable.number) +
            conditional(toolFromTable.productId, ".") +
            toolFromTable.productId +
            ", " +
            toolFromTable.description;
          break;
        }
      }

      if (!(lastToolID == tool.number)) {
        writeComment("N" + startSeq + " TOOL " + desc);
        startSeq += getProperty("sequenceNumberIncrement");
      } else {
        if (section.getForceToolChange()) {
          desc =
            "T0" +
            toolFormat.format(tool.number) +
            conditional(tool.productId, ".") +
            tool.productId +
            ", " +
            tool.description;
          writeComment("N" + startSeq + " TOOL " + desc);
          startSeq += getProperty("sequenceNumberIncrement");
        }
      }

      lastToolID = tool.number;
    }
  }

  writeln("");
}
```

## Practical Notes

- Keep this list as a guide for restart points only where full safe start conditions are present.
- If your machine/control needs extra safety blocks (work offset, plane, cutter comp, spindle mode), ensure your post emits them consistently at restartable entries.
- Test with at least:
  - normal tool changes
  - force tool change with same tool
  - force tool change with orientation/state changes

## Takeaway

For restart-safe operation lists in Fusion posts, checking only tool number is not enough.  
Include `section.getForceToolChange()` and your list will align with real, usable restart locations.

---

Source discussion: [Autodesk Fusion Manufacture Forum - Add Operation List](https://forums.autodesk.com/t5/fusion-manufacture-forum/add-operation-list/td-p/13639991)
