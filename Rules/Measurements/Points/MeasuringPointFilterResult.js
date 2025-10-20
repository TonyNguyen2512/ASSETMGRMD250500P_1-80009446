import FilterLibrary from '../../Filter/FilterLibrary';

export default function MeasuringPointFilterResult(context) {
    let result1 = context.evaluateTargetPath('#Page:MeasuringPointsListFilterPage/#Control:SortFilter/#Value');
    FilterLibrary.formatDescendingSorterDisplayText(result1);

    let result2 = context.evaluateTargetPath('#Page:MeasuringPointsListFilterPage/#Control:CounterFilter/#Value');
    let result3 = context.evaluateTargetPath('#Page:MeasuringPointsListFilterPage/#Control:ValCodeFilter/#Value');
  
    return [result1, result2, result3];
}
