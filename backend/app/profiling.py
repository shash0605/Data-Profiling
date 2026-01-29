from sqlalchemy import create_engine, MetaData, Table, func, select

def calculate_quality_score(row_count, null_count, column_count):
    if row_count == 0:
        return 0.0
    total_cells = row_count * column_count
    #  formula: (Total Cells - Nulls) / Total Cells * 100
    score = ((total_cells - null_count) / total_cells) * 100
    return round(score, 2)

def get_ai_analysis(row_count, null_count, score):

    if score < 90:
        return f"Warning: High null density detected ({null_count} nulls). Data reliability is moderate."
    else:
        return "Data quality is excellent. Ready for production use."

def run_profiling_logic(database_url, table_name):
    engine = create_engine(database_url)
    metadata = MetaData()
    
    table = Table(table_name, metadata, autoload_with=engine)
    
    with engine.connect() as connection:

        row_count = connection.execute(select(func.count()).select_from(table)).scalar()

        column_count = len(table.columns)
        
        total_nulls = 0
        for column in table.columns:
            null_query = select(func.count()).select_from(table).where(column == None)
            total_nulls += connection.execute(null_query).scalar()
            
        score = calculate_quality_score(row_count, total_nulls, column_count)
        
        return row_count, column_count, total_nulls, score